import type { Express, Request, Response, NextFunction } from "express";
import type { Server } from "http";
import { storage } from "./storage.js";
import { api } from "../shared/routes.js";
import { z } from "zod";
import { Resend } from "resend";
import multer from "multer";
import path from "path";
import fs from "fs";
import cookieSession from "cookie-session";
import type { InsertInquiry, Inquiry, Role } from "../shared/schema.js";
import { getInquiryDetails, INQUIRY_HONEYPOT } from "../shared/inquiry.js";
import { BUSINESS_EMAIL } from "../shared/seo.js";
import { PUBLIC_SEO_PAGES, type SeoOverride } from "../shared/seo.js";

const UPLOADS_DIR = process.env.VERCEL
  ? path.join("/tmp", "uploads")
  : path.join(process.cwd(), "public", "uploads");

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const uploadStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9-_]/g, "_");
    cb(null, `${name}-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = /\.(jpg|jpeg|png|webp|gif|svg|mp4|mov)$/i;
    if (allowed.test(path.extname(file.originalname))) {
      cb(null, true);
    } else {
      cb(new Error("Only image and video files are allowed"));
    }
  },
});

function requireRole(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const sessionRole = (req.session as any)?.role as Role | undefined;
    if (sessionRole && (sessionRole === "owner" || roles.includes(sessionRole))) {
      return next();
    }
    res.status(401).json({ message: "Unauthorized" });
  };
}

function sessionActor(req: Request): Role | undefined {
  const session = req.session as any;
  return session?.role as Role | undefined;
}

function getEmailRecipients(envValue: string | undefined, fallback: string[]) {
  return envValue
    ? envValue.split(",").map((email) => email.trim()).filter(Boolean)
    : fallback;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Visitors type these values, so they are escaped: otherwise anything that looks
// like a tag would disappear from the email.
function renderInquiryEmail(inquiry: InsertInquiry, saved: boolean) {
  const rows = getInquiryDetails(inquiry)
    .map(({ label, value }) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value).replace(/\r?\n/g, "<br>")}</p>`)
    .join("\n");
  return `
    <h2>New Booking Inquiry</h2>
    ${rows}
    ${saved ? "" : "<p><strong>Please keep this email:</strong> the inquiry could not be saved in the website's database.</p>"}
    <hr>
    <p style="color: #888; font-size: 12px;">Submitted on ${new Date().toLocaleString()}</p>
  `;
}

// Together these stay below the 30 seconds Vercel gives a request, so a database
// that hangs instead of failing still leaves time to send the email.
const INQUIRY_DB_TIMEOUT_MS = 10_000;
const INQUIRY_EMAIL_TIMEOUT_MS = 12_000;

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: NodeJS.Timeout;
  const timeout = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} took longer than ${ms / 1000}s`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

/**
 * Answers with a 500 if a route handler fails. Express 4 doesn't catch errors of
 * async handlers, so a database error would crash the server, including an
 * inquiry that is being sent at that moment.
 */
function safely(handler: (req: Request, res: Response) => Promise<unknown>) {
  return (req: Request, res: Response) => {
    handler(req, res).catch((err) => {
      console.error(`[ERROR] ${req.method} ${req.path}:`, err);
      if (!res.headersSent) res.status(500).json({ message: "Internal server error" });
    });
  };
}

function renderInquiryEmailText(inquiry: InsertInquiry, saved: boolean) {
  const rows = getInquiryDetails(inquiry).map(({ label, value }) => `${label}: ${value}`).join("\n");
  return `New Booking Inquiry\n\n${rows}\n${saved ? "" : "\nPlease keep this email: the inquiry could not be saved in the website database.\n"}\nSubmitted on ${new Date().toLocaleString()}`;
}

/** Sends the notification email for a new inquiry. Throws if it was not accepted. */
async function sendInquiryEmail(inquiry: InsertInquiry, saved: boolean) {
  if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY is not configured");

  const configured = getEmailRecipients(process.env.BOOKING_ALERT_TO, []);
  // Always notify the business inbox, plus any configured alert recipients.
  const recipients = Array.from(new Set([...configured, "info@djmisshaze.com", "poseidonstudios3000@gmail.com"]));
  const subject = `New Booking Inquiry: ${inquiry.eventType} in ${inquiry.location} on ${inquiry.date}`.replace(/\s+/g, " ");
  const payload = {
    to: recipients,
    replyTo: inquiry.email || undefined,
    subject,
    html: renderInquiryEmail(inquiry, saved),
    text: renderInquiryEmailText(inquiry, saved),
  };
  const resend = new Resend(process.env.RESEND_API_KEY);
  // Resend reports failures in `error` instead of throwing.
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM || "DJ Miss Haze Bookings <bookings@djmisshaze.com>",
    ...payload,
  });
  if (!error) {
    console.log(`[EMAIL] Booking inquiry sent to ${recipients.join(", ")}`);
    return;
  }
  // Until djmisshaze.com is verified in Resend, the branded sender is rejected.
  // Resend's test sender can still deliver to the Resend account owner, so use
  // it as a fallback rather than losing the notification. Once the domain is
  // verified the primary send above succeeds and this path is not used.
  console.error(`[EMAIL] Primary send failed (${error.name}: ${error.message}); trying Resend test sender fallback`);
  const fallbackRecipients = recipients.filter((email) => email === "poseidonstudios3000@gmail.com");
  const { error: fallbackError } = await resend.emails.send({
    from: "DJ Miss Haze Bookings <onboarding@resend.dev>",
    ...payload,
    to: fallbackRecipients.length ? fallbackRecipients : ["poseidonstudios3000@gmail.com"],
  });
  if (fallbackError) throw new Error(`${error.name}: ${error.message}; fallback: ${fallbackError.name}: ${fallbackError.message}`);
  console.log("[EMAIL] Booking inquiry sent via Resend test sender fallback; verify djmisshaze.com in Resend for branded delivery to info@djmisshaze.com");
}

function isCronAuthorized(req: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) return true;
  return req.get("authorization") === `Bearer ${cronSecret}`;
}

async function sendMonitorAlert(subject: string, html: string) {
  const apiKey = process.env.MONITOR_RESEND_API_KEY || process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("No Resend API key configured for monitor alerts");
  }

  const resend = new Resend(apiKey);
  const recipients = getEmailRecipients(process.env.MONITOR_ALERT_TO, [
    "poseidonstudios3000@gmail.com",
    "info@djmisshaze.com",
  ]);

  await resend.emails.send({
    from:
      process.env.MONITOR_ALERT_FROM ||
      process.env.RESEND_FROM ||
      "DJ Miss Haze Monitor <bookings@djmisshaze.com>",
    to: recipients,
    subject,
    html,
  });
}

async function seedDatabase() {
  const existingPosts = await storage.getPosts();
  if (existingPosts.length === 0) {
    await storage.createPost({
      location: "DALLAS",
      title: "Top 5 Rooftops for Events",
      category: "Venues",
      content: "Discover the best skyline views...",
    });
    await storage.createPost({
      location: "CHICAGO",
      title: "Industrial Wedding Venues",
      category: "Venues",
      content: "Raw spaces for modern vibes...",
    });
    await storage.createPost({
      location: "DENVER",
      title: "Underground Bass Clubs",
      category: "Nightlife",
      content: "Where the bass hits different...",
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  const redirects: Record<string, string> = {
    "/weddings": "/wedding-dj",
    "/weddings/": "/wedding-dj",
    "/corporate-events": "/corporate-event-dj",
    "/corporate-events/": "/corporate-event-dj",
    "/private-events": "/private-event-dj",
    "/private-events/": "/private-event-dj",
  };

  app.get(Object.keys(redirects), (req, res) => {
    res.redirect(301, redirects[req.path]);
  });

  // Sessions are stored entirely in a signed cookie (not server memory), since Vercel's
  // serverless functions don't share memory across instances/cold starts — a memory-backed
  // session store would randomly "forget" logins depending on which instance handles a request.
  // This requires SESSION_SECRET to be a stable value shared by every instance.
  const sessionSecret = process.env.SESSION_SECRET || "dev-session-secret";

  if (process.env.NODE_ENV === "production" && !process.env.SESSION_SECRET) {
    console.warn("[SESSION] SESSION_SECRET is not configured; admin logins will not work reliably in production.");
  }

  app.use(
    cookieSession({
      name: "session",
      keys: [sessionSecret],
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    })
  );

  app.use("/uploads", (req, res, next) => {
    const filePath = path.join(UPLOADS_DIR, req.path);
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      res.status(404).json({ message: "File not found" });
    }
  });

  // Not awaited. Without the catch, a database outage would crash the server here
  // and take the inquiry form down with it.
  seedDatabase().catch((err) => console.error("[DB ERROR] Seeding posts failed:", err));

  app.post("/api/admin/login", safely(async (req, res) => {
    const parsed = z
      .object({ role: z.enum(["owner", "seo", "content"]), password: z.string().min(1) })
      .safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Role and password are required" });
    }

    const expected = {
      owner: process.env.OWNER_PASSWORD,
      seo: process.env.SEO_PASSWORD,
      content: process.env.CONTENT_PASSWORD,
    }[parsed.data.role];
    if (!expected || parsed.data.password !== expected) {
      return res.status(401).json({ message: "Invalid role or password" });
    }

    (req.session as any).role = parsed.data.role;
    await storage.createAuditLogEntry({ actor: parsed.data.role, action: "login" });

    res.json({ success: true, role: parsed.data.role });
  }));

  app.post("/api/admin/logout", (req, res) => {
    req.session = null;
    res.json({ success: true });
  });

  app.get("/api/admin/session", (req, res) => {
    const session = req.session as any;
    if (!session?.role) {
      // Lets the login form leave out the Owner role until its password is set.
      return res.json({ isAuthenticated: false, ownerLoginEnabled: !!process.env.OWNER_PASSWORD });
    }
    res.json({ isAuthenticated: true, role: session.role });
  });

  app.get("/api/admin/audit-log", requireRole("owner"), safely(async (_req, res) => {
    const entries = await storage.getAuditLog(200);
    res.json(entries);
  }));

  app.get(api.inquiries.list.path, requireRole("owner"), safely(async (_req, res) => {
    const inquiries = await storage.getInquiries();
    res.json(inquiries);
  }));

  app.get("/api/health/booking-form", async (req, res) => {
    if (!isCronAuthorized(req)) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const checkedAt = new Date();
    const failures: string[] = [];
    let syntheticInquiryId: number | undefined;

    try {
      if (req.query.testAlert === "true") {
        await sendMonitorAlert(
          "[TEST - no action needed] DJ Miss Haze booking form monitor alert",
          `
            <h2>TEST ALERT - no action needed</h2>
            <p>This is a test of the DJ Miss Haze booking form monitor alert email.</p>
            <p><strong>No booking inquiry failed.</strong> The form monitor is being verified intentionally.</p>
            <p><strong>Checked at:</strong> ${checkedAt.toISOString()}</p>
            <p>If this were a real alert, this email would include the failing check details and point to Vercel deployment logs and environment variables.</p>
          `,
        );

        return res.json({
          status: "test-alert-sent",
          checkedAt: checkedAt.toISOString(),
        });
      }

      if (!process.env.DATABASE_URL) {
        failures.push("DATABASE_URL is not configured");
      }

      if (!process.env.RESEND_API_KEY) {
        failures.push("RESEND_API_KEY is not configured");
      }

      const eventDate = new Date(checkedAt);
      eventDate.setUTCDate(eventDate.getUTCDate() + 30);
      const date = `${String(eventDate.getUTCMonth() + 1).padStart(2, "0")}/${String(eventDate.getUTCDate()).padStart(2, "0")}/${eventDate.getUTCFullYear()}`;

      const syntheticInquiry = api.inquiries.create.input.parse({
        eventType: "monitor",
        location: "automated-health-check",
        date,
        name: `Backend Health Monitor ${checkedAt.toISOString()}`,
        email: "poseidonstudios3000@gmail.com",
        phone: "",
        guestCount: "Under 50",
        budget: "Not sure yet",
        message: "Automated health check",
      });

      const created = await storage.createInquiry(syntheticInquiry);
      syntheticInquiryId = created.id;
      await storage.deleteInquiry(created.id);

      if (failures.length > 0) {
        throw new Error(failures.join("; "));
      }

      res.json({
        status: "ok",
        checkedAt: checkedAt.toISOString(),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown booking form health check failure";
      const html = `
        <h2>DJ Miss Haze booking form health check failed</h2>
        <p>The daily backend monitor found a problem with the booking form path.</p>
        <p><strong>Checked at:</strong> ${checkedAt.toISOString()}</p>
        <p><strong>Error:</strong> ${message}</p>
        <p><strong>Synthetic inquiry id:</strong> ${syntheticInquiryId ?? "not created"}</p>
        <p>Check Vercel deployment logs and production environment variables.</p>
      `;

      try {
        await sendMonitorAlert(
          "[URGENT] DJ Miss Haze booking form health check failed",
          html,
        );
      } catch (alertError) {
        console.error("[MONITOR ALERT ERROR]", alertError);
      }

      res.status(500).json({
        status: "failed",
        message,
        checkedAt: checkedAt.toISOString(),
      });
    }
  });

  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      // Honeypot: invisible to people, bots fill it in. Answer with an error and
      // not a fake success, so a person caught by mistake knows to write instead.
      if (req.body?.[INQUIRY_HONEYPOT]) {
        console.warn("[INQUIRY REJECTED] Honeypot field was filled in");
        return res.status(400).json({
          message: `Your inquiry couldn't be sent. Please email ${BUSINESS_EMAIL} instead.`,
        });
      }

      const input = api.inquiries.create.input.parse(req.body);

      // A lead must never get lost: if the database fails, the email still goes
      // out and the visitor gets the normal thank-you.
      let inquiry: Inquiry | undefined;
      try {
        inquiry = await withTimeout(storage.createInquiry(input), INQUIRY_DB_TIMEOUT_MS, "Saving the inquiry");
      } catch (dbError) {
        console.error("[DB ERROR] Inquiry was NOT saved, relying on the email:", dbError);
      }

      let emailed = false;
      let emailFailure = "";
      try {
        await withTimeout(sendInquiryEmail(input, !!inquiry), INQUIRY_EMAIL_TIMEOUT_MS, "Sending the inquiry email");
        emailed = true;
      } catch (emailError) {
        console.error("[EMAIL ERROR]", emailError);
        // Included in the response, because the server logs aren't available to
        // everyone who maintains the site. Email addresses are taken out.
        emailFailure = (emailError instanceof Error ? emailError.message : "unknown").replace(/[^\s<>()]+@[^\s<>()]+/g, "[email]");
      }

      if (!inquiry && !emailed) {
        console.error("[INQUIRY LOST] Neither saved nor emailed; the visitor was asked to write an email instead.");
        return res.status(500).json({ message: `Your inquiry couldn't be sent. Please email ${BUSINESS_EMAIL} instead.` });
      }

      // If the inquiry was saved, it has come through: show the visitor success
      // even if the notification email failed, instead of an error that invites
      // a duplicate submission. The failure is logged above for follow up.
      if (!emailed) {
        console.error(`[INQUIRY SAVED WITHOUT EMAIL] id=${inquiry?.id} reason=${emailFailure}`);
      }

      res.status(201).json(inquiry ? { ...inquiry, emailed } : { success: true, emailed });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get(api.posts.list.path, safely(async (req, res) => {
    const posts = await storage.getPosts();
    res.json(posts);
  }));

  app.get(api.corporateContent.list.path, safely(async (_req, res) => {
    const content = await storage.getCorporateContent();
    res.json(content);
  }));

  app.post(api.corporateContent.update.path, requireRole("seo", "content"), async (req, res) => {
    try {
      const input = api.corporateContent.update.input.parse(req.body);
      const content = await storage.upsertCorporateContent(input);
      const actor = sessionActor(req);
      if (actor) {
        await storage.createAuditLogEntry({
          actor,
          action: "update-corporate-content",
          target: input.sectionKey,
        });
      }
      res.json(content);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get("/api/site-content", safely(async (_req, res) => {
    const content = await storage.getSiteContent();
    res.json(content);
  }));

  app.post("/api/admin/site-content", requireRole("seo", "content"), async (req, res) => {
    try {
      const input = z.object({
        sectionKey: z.string(),
        content: z.record(z.any()),
      }).parse(req.body);
      const content = await storage.upsertSiteContent(input);
      const actor = sessionActor(req);
      if (actor) {
        await storage.createAuditLogEntry({
          actor,
          action: "update-site-content",
          target: input.sectionKey,
        });
      }
      res.json(content);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get("/api/admin/seo-content", requireRole("seo"), safely(async (_req, res) => {
    const rows = await storage.getSiteContent();
    const overrides = rows
      .filter((row) => row.sectionKey.startsWith("seo:"))
      .map((row) => ({ path: row.sectionKey.slice(4), ...(row.content as SeoOverride) }));
    res.json(overrides);
  }));

  app.post("/api/admin/seo-content", requireRole("seo"), safely(async (req, res) => {
    const parsed = z
      .object({
        path: z.string().min(1),
        title: z.string().optional(),
        description: z.string().optional(),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.errors[0].message });
    }

    if (!PUBLIC_SEO_PAGES.some((page) => page.path === parsed.data.path)) {
      return res.status(400).json({ message: "Unknown page" });
    }

    const content = await storage.upsertSiteContent({
      sectionKey: `seo:${parsed.data.path}`,
      content: { title: parsed.data.title, description: parsed.data.description },
    });

    const actor = sessionActor(req);
    if (actor) {
      await storage.createAuditLogEntry({
        actor,
        action: "update-seo-content",
        target: parsed.data.path,
      });
    }

    res.json(content);
  }));

  app.get("/api/site-images", safely(async (_req, res) => {
    const images = await storage.getSiteImages();
    res.json(images);
  }));

  app.post("/api/admin/upload", requireRole("content"), upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
      const imageKey = req.body.imageKey;
      if (!imageKey) {
        return res.status(400).json({ message: "imageKey is required" });
      }
      const url = `/uploads/${req.file.filename}`;
      const image = await storage.upsertSiteImage({
        imageKey,
        url,
        originalName: req.file.originalname,
      });
      const actor = sessionActor(req);
      if (actor) {
        await storage.createAuditLogEntry({
          actor,
          action: "upload-image",
          target: imageKey,
        });
      }
      res.json(image);
    } catch (err) {
      res.status(500).json({ message: "Upload failed" });
    }
  });

  app.delete("/api/admin/site-images/:imageKey", requireRole("owner"), async (req, res) => {
    try {
      const existing = await storage.getSiteImageByKey(req.params.imageKey);
      if (existing) {
        const filePath = path.join(UPLOADS_DIR, path.basename(existing.url));
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
        await storage.deleteSiteImage(req.params.imageKey);
      }
      const actor = sessionActor(req);
      if (actor) {
        await storage.createAuditLogEntry({
          actor,
          action: "delete-image",
          target: req.params.imageKey,
        });
      }
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ message: "Delete failed" });
    }
  });

  return httpServer;
}
