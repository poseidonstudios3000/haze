import type { InsertInquiry } from "./schema.js";

// The "Check Your Date" form: answer options, and the labelled list of answers
// that the notification email and the admin view both render.

export const INQUIRY_EVENT_TYPES = [
  "Brand Activation",
  "Corporate Event",
  "Engagement Party",
  "Destination Event",
  "Private Party",
  "Wedding",
  "Other",
] as const;

export const INQUIRY_GUEST_COUNTS = ["Under 50", "50–100", "100–200", "200–400", "400+"] as const;

export const INQUIRY_BUDGETS = [
  "Under $3,000",
  "$3,000–$4,500",
  "$4,500–$6,500",
  "$6,500+",
  "Not sure yet",
] as const;

/**
 * Name of the honeypot field. Deliberately meaningless: a name like "website"
 * or "company" could be filled by a browser's autofill and block a real person.
 */
export const INQUIRY_HONEYPOT = "hz_leave_blank";

/** Every answer of an inquiry, in form order. Add new form fields here too. */
export function getInquiryDetails(inquiry: InsertInquiry): { label: string; value: string }[] {
  const details: [string, string | null | undefined][] = [
    ["Event date", inquiry.date],
    ["Event type", inquiry.eventType],
    ["City & venue", inquiry.location],
    ["Guest count", inquiry.guestCount],
    ["Entertainment budget", inquiry.budget],
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Phone", inquiry.phone],
    ["Anything else", inquiry.message],
  ];
  return details.map(([label, value]) => ({ label, value: value?.trim() || "Not provided" }));
}
