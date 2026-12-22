import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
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

const LABEL_CLASS = "block text-xs font-bold leading-4 text-white";
// 16px text on phones, or iOS zooms the page when a field gets focus.
const FIELD_CLASS =
  "bg-black border-white/20 px-2.5 text-base md:text-sm placeholder:text-xs placeholder:tracking-tight placeholder:text-white/60 aria-[invalid=true]:border-red-400 [color-scheme:dark]";
const CONTROL_CLASS = cn("h-10 md:h-9", FIELD_CLASS);

export function InquiryForm() {
  const [pathname] = useLocation();
  // Keyed by path, so navigating to another page starts with that page's event type.
  return <InquiryCard key={pathname} defaultEventType={getDefaultEventType(pathname)} />;
}

function InquiryCard({ defaultEventType }: { defaultEventType: EventType | "" }) {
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
      className="w-full max-w-xl mx-auto scroll-mt-16 rounded-2xl border border-white/10 bg-zinc-950/90 p-4 sm:p-5 text-left shadow-2xl backdrop-blur-md"
      data-testid="inquiry-form"
    >
      {submitted ? (
        <ThankYou />
      ) : (
        <>
          <h2 className="text-2xl leading-tight text-white">Check Your Date</h2>
          <p className="mt-1 text-[13px] leading-snug text-white/80">
            Tell me a little about your event and I'll come back with availability and a quote, usually within one
            business day.
          </p>
          <p className="mt-1 text-[13px] leading-snug text-white/80">
            Want to skip the email tag?{" "}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary underline underline-offset-2 hover:no-underline"
              data-testid="link-inquiry-calendly"
            >
              Grab a 30-minute call here
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="mt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2.5">
                <Field name="date" label="Event date" required helper="Not set yet? Pick your best guess and mention it below.">
                  {(field) => (
                    <Input
                      {...field}
                      type="date"
                      min={getEarliestDate()}
                      onClick={openDatePicker}
                      className={cn(CONTROL_CLASS, "block appearance-none")}
                    />
                  )}
                </Field>
                <SelectField name="eventType" label="Event type" options={INQUIRY_EVENT_TYPES} />
                <Field name="location" label="City & venue" required wide>
                  {(field) => (
                    <Input
                      {...field}
                      type="text"
                      maxLength={300}
                      placeholder="Your venue name and city, or just the city if undecided"
                      className={CONTROL_CLASS}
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
                      className={CONTROL_CLASS}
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
                      className={CONTROL_CLASS}
                    />
                  )}
                </Field>
                <Field name="phone" label="Phone">
                  {(field) => (
                    <Input
                      {...field}
                      type="tel"
                      autoComplete="tel"
                      maxLength={50}
                      placeholder="Optional, only if you'd prefer I text or call."
                      className={CONTROL_CLASS}
                    />
                  )}
                </Field>
                <Field name="message" label="Anything else I should know?">
                  {(field) => (
                    <Textarea
                      {...field}
                      rows={2}
                      maxLength={3000}
                      placeholder="Vibe, must-play songs, planner's name, how you found me…"
                      className={cn(FIELD_CLASS, "min-h-[52px] py-1.5")}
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
                className="mt-3 w-full text-base hover:scale-100 focus-visible:ring-2 focus-visible:ring-white"
                data-testid="button-inquiry-submit"
              >
                {form.formState.isSubmitting ? "Sending..." : "Check My Date"}
              </Button>
              <p className="mt-2 text-center text-[11px] leading-snug text-white/70">
                No spam, or bots, ever. Your details are only used to reply to this inquiry.
              </p>
            </form>
          </Form>
        </>
      )}
    </div>
  );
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
  /** Spans both columns. */
  wide?: boolean;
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
        <span aria-hidden="true" className="text-primary">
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
      {helper && <FormDescription className="text-[11px] leading-snug text-white/70">{helper}</FormDescription>}
      <FormMessage className="text-xs text-red-400" />
    </>
  );
}

function Field({ name, label, required, helper, wide, children }: FieldProps & { children: (props: ControlProps) => ReactNode }) {
  return (
    <FormField<InquiryFormData>
      name={name}
      render={({ field }) => (
        <FormItem className={cn("min-w-0 space-y-1", wide && "sm:col-span-2")}>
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

function SelectField({ name, label, options, helper }: Omit<FieldProps, "required" | "wide"> & { options: readonly string[] }) {
  return (
    <FormField<InquiryFormData>
      name={name}
      render={({ field }) => (
        <FormItem className="min-w-0 space-y-1">
          <FieldLabel label={label} required />
          <Select value={field.value} onValueChange={field.onChange} name={field.name}>
            <FormControl>
              {/* The ref lets a failed submit move focus to the first invalid field. */}
              <SelectTrigger
                ref={field.ref}
                onBlur={field.onBlur}
                aria-required
                className={cn(CONTROL_CLASS, "data-[placeholder]:text-white/60")}
                data-testid={`select-inquiry-${name}`}
              >
                <SelectValue placeholder="Select" />
              </SelectTrigger>
            </FormControl>
            <SelectContent className="z-[60] border-white/20 bg-black">
              {options.map((option) => (
                <SelectItem key={option} value={option} className="cursor-pointer py-2 text-white focus:bg-white/15 focus:text-white">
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

  // The form it replaces is much taller, so without this the message could end up
  // above the visible part of the page. Focus makes screen readers read it out.
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div ref={ref} tabIndex={-1} className="py-6 sm:py-8 text-center focus:outline-none" data-testid="inquiry-thank-you">
      <p className="text-xl sm:text-2xl font-black font-display leading-snug text-white">
        You're in, thank you for taking the time to reach out!
      </p>
      <p className="mt-4 text-base leading-relaxed text-white/85">
        I've got your date and details. I'll check availability and will reply within one business day with next steps
        and a quote. I am excited to meet you.
      </p>
    </div>
  );
}
