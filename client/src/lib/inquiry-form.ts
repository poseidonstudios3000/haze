/** Id of the inquiry form, one per page. */
export const INQUIRY_FORM_ID = "inquire";

/**
 * Used by every "Inquire Now" style button. Where the whole form is on the first
 * screen (desktop heroes) it goes to the top of the page, so the hero stays
 * complete. Otherwise it goes to the start of the form.
 */
export function scrollToInquiryForm() {
  const form = document.getElementById(INQUIRY_FORM_ID);
  const bottom = form ? form.getBoundingClientRect().bottom + window.scrollY : 0;
  if (form && bottom > window.innerHeight) form.scrollIntoView({ behavior: "smooth", block: "start" });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}
