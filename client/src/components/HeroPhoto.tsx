import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { isFirstRender } from "@/lib/first-render";

// The photo behind every hero (city pages, homepage and event pages, landing
// page, resource, destination and rentals pages).
//
// Visible without JavaScript: on page load the photo renders with no initial
// opacity, so the prerendered HTML shows it before the scripts run. With
// `fadeIn`, a photo that mounts later (after a client-side navigation) still
// fades in as before.
//
// No alt text on screen: if the photo fails to load, it is hidden, so the
// browser can't paint the alt text or a broken image icon over the hero. The
// alt text is also transparent, as a second guard while the error is pending.
// Screen readers still read the alt text.

type HeroPhotoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "onError"> & {
  /** Fade in from transparent when the photo mounts after the first render. */
  fadeIn?: boolean;
};

export function HeroPhoto({ fadeIn = false, className, src, ...rest }: HeroPhotoProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  // Decided once at mount: never fade on page load.
  const [fade] = useState(() => fadeIn && !isFirstRender());

  useEffect(() => {
    // Catches a photo that already failed before the error handler could run.
    const img = ref.current;
    setFailed(Boolean(img && img.complete && img.naturalWidth === 0));
  }, [src]);

  const props = {
    ...rest,
    ref,
    src,
    className: cn(className, "text-transparent", failed && "invisible"),
    onError: () => setFailed(true),
  };

  if (fade) {
    return (
      <motion.img
        {...(props as any)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      />
    );
  }
  return <img {...props} />;
}
