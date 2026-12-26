import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { useLocation } from "wouter";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  INQUIRY_BUDGETS,
  INQUIRY_EVENT_TYPES,
  INQUIRY_GUEST_COUNTS,
  INQUIRY_HONEYPOT,
} from "@shared/inquiry";
import {
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_HREF,
  getEventLayoutForPath,
  normalizePath,
  type EventLayout,
} from "@shared/seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiRequest } from "@/lib/queryClient";
import { trackEvent } from "@/lib/analytics";
import { INQUIRY_FORM_ID } from "@/lib/inquiry-form";
import { cn } from "@/lib/utils";

// The site's only inquiry form, "Check Your Date". Copy is the client's own
// wording: don't rephrase it. Answer options live in shared/inquiry.ts.

const CALENDLY_URL = "https://calendly.com/djmisshaze/30min";

type EventType = (typeof INQUIRY_EVENT_TYPES)[number];

const EVENT_TYPE_BY_LAYOUT: Record<EventLayout, EventType> = {
  wedding: "Wedding",
  corporate_event: "Corporate Event",
  private_event: "Private Party",
  pr_show: "Brand Activation",
};

// Each event page has its own accent color (see the [data-layout] rules in
// index.css): wedding terracotta, corporate blue, private tennis yellow and
// other events pink. The form follows the page it sits on.
const FORM_ACCENTS: Record<EventLayout, { accent: string; hover: string; foreground: string; soft: string; softStrong: string }> = {
  wedding: { accent: "hsl(15 39% 51%)", hover: "hsl(15 39% 43%)", foreground: "#FFFFFF", soft: "hsla(15, 39%, 51%, 0.14)", softStrong: "hsla(15, 39%, 51%, 0.45)" },
  corporate_event: { accent: "hsl(217 91% 60%)", hover: "hsl(217 91% 51%)", foreground: "#FFFFFF", soft: "hsla(217, 91%, 60%, 0.14)", softStrong: "hsla(217, 91%, 60%, 0.45)" },
  private_event: { accent: "hsl(62 84% 54%)", hover: "hsl(62 84% 45%)", foreground: "#0D0D0D", soft: "hsla(62, 84%, 54%, 0.14)", softStrong: "hsla(62, 84%, 54%, 0.45)" },
  pr_show: { accent: "hsl(330 85% 54%)", hover: "hsl(330 85% 45%)", foreground: "#FFFFFF", soft: "hsla(330, 85%, 54%, 0.14)", softStrong: "hsla(330, 85%, 54%, 0.45)" },
};

// Read from the route and not from the theme: the theme also remembers the last
// visited event type, which says nothing about the page someone is on now.
function getDefaultEventType(pathname: string): EventType | "" {
  if (normalizePath(pathname) === "/destination-dj") return "Destination Event";
  const layout = getEventLayoutForPath(pathname);
  return layout ? EVENT_TYPE_BY_LAYOUT[layout] : "";
}

/** Tomorrow in the visitor's own time zone, as the date input's yyyy-mm-dd. */
function getEarliestDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const inquiryFormSchema = z.object({
  // ISO dates of equal length sort as text. The length check catches 5-digit years.
  date: z
    .string()
    .min(1, "Please pick your event date")
    .refine((date) => !date || date.length === 10, "Please check the year")
    .refine((date) => !date || date >= getEarliestDate(), "Please pick a date from tomorrow on"),
  eventType: z.string().min(1, "Please choose an event type"),
  location: z.string().trim().min(1, "Please enter your venue and city, or just the city"),
  guestCount: z.string().min(1, "Please choose a guest count"),
  budget: z.string().min(1, "Please choose a budget, or Not sure yet"),
  name: z.string().trim().min(2, "Please enter your name"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email")
    .email("Please enter a valid email, like name@example.com"),
  phone: z
    .string()
    .trim()
    .refine((phone) => !phone || phone.replace(/\D/g, "").length >= 7, "Please enter a valid phone number"),
  message: z.string().trim(),
  [INQUIRY_HONEYPOT]: z.string(),
});

type InquiryFormData = z.infer<typeof inquiryFormSchema>;

// Text sits directly on the hero photo, so it gets a soft shadow.
const TEXT_SHADOW = "[text-shadow:0_1px_6px_rgba(0,0,0,0.8)]";
const LABEL_CLASS = "block text-[11px] font-bold uppercase tracking-[0.14em] leading-4 text-[#F5F0EB]";
// The hero form's field style: same for inputs, dropdowns and the text area.
const CONTROL_CLASS = "h-12 w-full rounded-2xl bg-white/[0.06] border-white/15 px-4 text-[15px] text-[#F5F0EB] placeholder:text-white/40 shadow-inner transition hover:border-white/30 focus:border-[color:var(--form-accent)] focus:ring-2 focus:ring-[color:var(--form-accent-soft-strong)] [color-scheme:dark]";
// Long placeholders end in "..." where a column is too narrow for them.
const INPUT_CLASS = cn(CONTROL_CLASS, "text-ellipsis placeholder:text-sm");

export function InquiryForm({ accent }: { accent?: EventLayout }) {
  const [pathname] = useLocation();
  // The page's own accent wins: an explicit prop, then the route's event
  // layout. Neutral pages (city hubs, suburbs, blog) keep the wedding
  // copper, matching their copper headings, instead of a remembered theme.
  const theme = accent ?? getEventLayoutForPath(pathname) ?? "wedding";
  // Keyed by path, so navigating to another page starts with that page's event type.
  return <InquiryCard key={pathname} defaultEventType={getDefaultEventType(pathname)} accent={theme} />;
}

function InquiryCard({ defaultEventType, accent }: { defaultEventType: EventType | ""; accent: EventLayout }) {
  const colors = FORM_ACCENTS[accent];
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  const form = useForm<InquiryFormData>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: {
      date: "",
      eventType: defaultEventType,
      location: "",
      guestCount: "",
      budget: "",
      name: "",
      email: "",
      phone: "",
      message: "",
      [INQUIRY_HONEYPOT]: "",
    },
  });

  const onSubmit = async (data: InquiryFormData) => {
    setFailed(false);
    const [year, month, day] = data.date.split("-");
    try {
      // apiRequest throws on a non-2xx response, so the lines below only run
      // once the inquiry has actually been accepted by the server.
      await apiRequest("POST", "/api/inquiries", { ...data, date: `${month}/${day}/${year}` });
    } catch {
      setFailed(true);
      return;
    }
    trackEvent("generate_lead", {
      form_location: window.location.pathname,
      event_type: data.eventType,
      guest_count: data.guestCount,
      budget: data.budget,
    });
    setSubmitted(true);
  };

  return (
    <div
      id={INQUIRY_FORM_ID}
      className="relative mt-4 sm:mt-6 w-full max-w-2xl lg:max-w-[760px] mx-auto scroll-mt-16 rounded-[28px] border border-white/10 bg-[#0D0D0D]/92 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-8"
      style={{
        ["--form-accent" as string]: colors.accent,
        ["--form-accent-hover" as string]: colors.hover,
        ["--form-accent-foreground" as string]: colors.foreground,
        ["--form-accent-soft" as string]: colors.soft,
        ["--form-accent-soft-strong" as string]: colors.softStrong,
      }}
      data-accent={accent}
      data-testid="inquiry-form"
    >
      {submitted ? (
        <ThankYou />
      ) : (
        <>
          <div className="mx-auto mb-4 h-1 w-14 rounded-full bg-[color:var(--form-accent)]" /><h2 className="text-center text-3xl md:text-4xl leading-none font-black font-display uppercase tracking-tight text-[#F5F0EB]">Check Your Date</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-6 text-white/70">
            Tell me a little about your event and I'll come back with availability and a quote, usually within one
            business day.
          </p>
          <p className="mt-5 text-center">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[color:var(--form-accent-soft-strong)] bg-[color:var(--form-accent-soft)] px-5 py-2.5 text-sm font-bold text-[#F5F0EB] transition hover:bg-[color:var(--form-accent-soft-strong)]"
              data-testid="link-inquiry-calendly"
            >
              Skip the form and schedule a call
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="mt-7">
              {/* Desktop rows: date, type, venue / guests, budget, name, email / phone,
                  message. The column widths are chosen so every placeholder fits. */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5 text-left">
                <SelectField name="eventType" label="Event type" options={INQUIRY_EVENT_TYPES} />
                <Field name="date" label="Event date" required helper="Not set yet? Pick your best guess and mention it below.">
                  {(field) => (
                    <Input
                      {...field}
                      type="date"
                      min={getEarliestDate()}
                      onClick={openDatePicker}
                      className={cn(INPUT_CLASS, "block appearance-none", !field.value && "text-muted-foreground")}
                    />
                  )}
                </Field>
                <Field name="location" label="City & venue" required className="sm:col-span-2">
                  {(field) => (
                    <Input
                      {...field}
                      type="text"
                      maxLength={300}
                      placeholder="Venue name and address"
                      className={INPUT_CLASS}
                    />
                  )}
                </Field>
                <SelectField name="guestCount" label="Guest count" options={INQUIRY_GUEST_COUNTS} />
                <SelectField
                  name="budget"
                  label="Entertainment budget"
                  options={INQUIRY_BUDGETS}
                  helper="Helps me send the right entertainment options the first time."
                />
                <Field name="name" label="Your Name" required>
                  {(field) => (
                    <Input
                      {...field}
                      type="text"
                      autoComplete="name"
                      maxLength={150}
                      placeholder="First and Last Name"
                      className={INPUT_CLASS}
                    />
                  )}
                </Field>
                <Field name="email" label="Email" required>
                  {(field) => (
                    <Input
                      {...field}
                      type="email"
                      autoComplete="email"
                      maxLength={200}
                      placeholder="Where should I send your quote?"
                      className={INPUT_CLASS}
                    />
                  )}
                </Field>
                <Field name="phone" label="Phone" className="sm:col-span-2">
                  {(field) => (
                    <Input
                      {...field}
                      type="tel"
                      autoComplete="tel"
                      maxLength={50}
                      placeholder="Optional, only if you'd prefer I text or call."
                      className={INPUT_CLASS}
                    />
                  )}
                </Field>
                <Field name="message" label="Anything else I should know?" className="sm:col-span-2">
                  {(field) => (
                    <Textarea
                      {...field}
                      rows={3}
                      onInput={growToContent}
                      maxLength={3000}
                      placeholder="Vibe, must-play songs, planner's name, how you found me…"
                      className={cn(INPUT_CLASS, "h-auto min-h-[96px] resize-y py-3 leading-6")}
                    />
                  )}
                </Field>
              </div>

              {/* Honeypot: off screen and out of the tab order, only bots fill it in.
                  readOnly because browsers never autofill read-only fields, while
                  Chrome can ignore autocomplete="off". Bots that post the form
                  directly still fill it in. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Leave this field blank
                  <input type="text" readOnly tabIndex={-1} autoComplete="off" {...form.register(INQUIRY_HONEYPOT)} />
                </label>
              </div>

              {failed && (
                <p role="alert" className="mt-3 text-sm font-medium text-red-400" data-testid="text-inquiry-error">
                  Something went wrong and your inquiry wasn't sent. Please try again, or email me at{" "}
                  <a href={BUSINESS_EMAIL_HREF} className="underline">
                    {BUSINESS_EMAIL}
                  </a>
                  .
                </p>
              )}

              <Button
                type="submit"
                variant="cta"
                size="lg"
                disabled={form.formState.isSubmitting}
                className="w-full mt-6 h-14 rounded-full bg-[color:var(--form-accent)] text-base font-black tracking-[0.18em] text-[color:var(--form-accent-foreground)] uppercase shadow-[0_12px_32px_var(--form-accent-soft-strong)] transition hover:bg-[color:var(--form-accent-hover)]"
                data-testid="button-inquiry-submit"
              >
                {form.formState.isSubmitting ? "Sending..." : "Submit"}
              </Button>
              <p className="mt-3 text-balance text-center text-xs leading-5 text-white/55">
                No spam, or bots, ever. Your details are only used to reply to this inquiry.
              </p>
            </form>
          </Form>
        </>
      )}
    </div>
  );
}

/** The message field starts as high as the other fields and grows with the text. */
function growToContent(event: FormEvent<HTMLTextAreaElement>) {
  const field = event.currentTarget;
  field.style.height = "auto";
  // Plus the border, which scrollHeight leaves out.
  field.style.height = `${field.scrollHeight + field.offsetHeight - field.clientHeight}px`;
}

// Desktop browsers only open the calendar from its small icon; open it from the
// whole field. Typing a date with the keyboard keeps working.
function openDatePicker(event: MouseEvent<HTMLInputElement>) {
  try {
    event.currentTarget.showPicker?.();
  } catch {
    // Not allowed here (e.g. inside an iframe): the icon still works.
  }
}

interface FieldProps {
  name: FieldPath<InquiryFormData>;
  label: string;
  required?: boolean;
  helper?: string;
  /** Column span in the form's grid. */
  className?: string;
}

/** Props every control gets: the react-hook-form field plus the shared attributes. */
type ControlProps = {
  name: string;
  value: string;
  onChange: (...event: unknown[]) => void;
  onBlur: () => void;
  ref: (instance: unknown) => void;
  "aria-required"?: boolean;
  "data-testid": string;
};

function FieldLabel({ label, required }: Pick<FieldProps, "label" | "required">) {
  return (
    <FormLabel className={LABEL_CLASS}>
      {label}
      {required && (
        <span aria-hidden="true" className="text-[color:var(--form-accent)]">
          {" "}
          *
        </span>
      )}
    </FormLabel>
  );
}

function FieldNotes({ helper }: Pick<FieldProps, "helper">) {
  return (
    <>
      {/* On desktop a helper stays on one line and runs into the free space
          under the next fields, unless error messages need that space. */}
      {helper && (
        <FormDescription
          className={cn(
            "text-xs leading-5 text-white/55",
          )}
        >
          {helper}
        </FormDescription>
      )}
      <FormMessage className="text-xs font-medium text-red-300" />
    </>
  );
}

function Field({ name, label, required, helper, className, children }: FieldProps & { children: (props: ControlProps) => ReactNode }) {
  return (
    <FormField<InquiryFormData>
      name={name}
      render={({ field }) => (
        <FormItem className={cn("min-w-0 space-y-2", className)}>
          <FieldLabel label={label} required={required} />
          <FormControl>
            {children({ ...field, "aria-required": required, "data-testid": `input-inquiry-${name}` })}
          </FormControl>
          <FieldNotes helper={helper} />
        </FormItem>
      )}
    />
  );
}

function SelectField({ name, label, options, helper }: Omit<FieldProps, "required" | "className"> & { options: readonly string[] }) {
  return (
    <FormField<InquiryFormData>
      name={name}
      render={({ field }) => (
        <FormItem className="min-w-0 space-y-2">
          <FieldLabel label={label} required />
          <Select value={field.value} onValueChange={field.onChange} name={field.name}>
            <FormControl>
              {/* The ref lets a failed submit move focus to the first invalid field. */}
              <SelectTrigger
                ref={field.ref}
                onBlur={field.onBlur}
                aria-required
                className={cn(CONTROL_CLASS, "shadow-none")}
                data-testid={`select-inquiry-${name}`}
              >
                <SelectValue placeholder="Select" />
              </SelectTrigger>
            </FormControl>
            <SelectContent className="bg-[#171717] border-white/15 rounded-2xl z-[60] p-1.5 shadow-2xl">
              {options.map((option) => (
                <SelectItem key={option} value={option} className="rounded-xl px-3 py-2.5 hover:bg-white/10 focus:bg-[color:var(--form-accent-soft)] cursor-pointer text-[#F5F0EB]">
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldNotes helper={helper} />
        </FormItem>
      )}
    />
  );
}

function ThankYou() {
  const ref = useRef<HTMLDivElement>(null);

  // Focus makes screen readers read the message out. On phones the form it replaces
  // is much taller, so the message can end up outside the visible part of the page
  // (between the header and the bottom bar, about 56px each). Only then scroll.
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.focus({ preventScroll: true });
    const { top, bottom } = element.getBoundingClientRect();
    if (top < 56 || bottom > window.innerHeight - 56) element.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div ref={ref} tabIndex={-1} className={cn("py-2 text-center focus:outline-none", TEXT_SHADOW)} data-testid="inquiry-thank-you">
      <p className="text-xl md:text-2xl font-black font-display tracking-tighter leading-snug text-white">
        You're in, thank you for taking the time to reach out!
      </p>
      <p className="mt-2 text-sm md:text-base text-white/80">
        I've got your date and details. I'll check availability and will reply within one business day with next steps
        and a quote. I am excited to meet you.
      </p>
    </div>
  );
}
