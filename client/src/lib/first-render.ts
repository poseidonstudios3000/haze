// Tells components whether they are mounting in the app's first render (the
// page load, and the prerender snapshot of it) or later, after a client-side
// navigation. App marks the first render done in an effect, which runs after
// every component of that first render has mounted.
//
// Hero photos use it to skip their fade-in on page load: the prerendered HTML
// then holds a visible photo instead of one stuck at opacity 0 until the
// JavaScript runs. Photos that mount after a navigation still fade in.

let firstRenderDone = false;

export function markFirstRenderDone() {
  firstRenderDone = true;
}

export function isFirstRender() {
  return !firstRenderDone;
}
