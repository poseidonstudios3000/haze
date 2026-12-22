/** Id of the inquiry form card, one per page. */
export const INQUIRY_FORM_ID = "inquire";

/** Used by every "Inquire Now" style button. Pages without a form scroll to the top. */
export function scrollToInquiryForm() {
  const form = document.getElementById(INQUIRY_FORM_ID);
  if (form) form.scrollIntoView({ behavior: "smooth", block: "start" });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}
