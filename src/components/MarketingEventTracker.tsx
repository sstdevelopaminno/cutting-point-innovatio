"use client";

import { useEffect } from "react";
import { captureFirstTouchAttribution, trackGaEvent } from "@/lib/ga";

function eventContext(anchor: HTMLAnchorElement) {
  return {
    ...captureFirstTouchAttribution(),
    link_url: anchor.href,
    link_text: (anchor.textContent ?? "").trim().slice(0, 120),
    page_path: window.location.pathname,
  };
}

export default function MarketingEventTracker() {
  useEffect(() => {
    captureFirstTouchAttribution();

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const rawHref = anchor.getAttribute("href") ?? "";
      const context = eventContext(anchor);

      if (rawHref.startsWith("tel:")) {
        trackGaEvent("contact_click", { ...context, contact_method: "phone" });
        return;
      }

      if (rawHref.startsWith("mailto:")) {
        trackGaEvent("contact_click", { ...context, contact_method: "email" });
        return;
      }

      if (/lin\.ee|line\.me/i.test(anchor.href)) {
        trackGaEvent("contact_click", { ...context, contact_method: "line" });
        return;
      }

      if (/facebook\.com/i.test(anchor.href)) {
        trackGaEvent("contact_click", { ...context, contact_method: "facebook" });
        return;
      }

      if (/maps\.app\.goo\.gl|google\.[^/]+\/maps/i.test(anchor.href)) {
        trackGaEvent("contact_click", { ...context, contact_method: "google_maps" });
        return;
      }

      try {
        const url = new URL(anchor.href, window.location.origin);

        if (url.origin === window.location.origin && url.pathname === "/contact") {
          trackGaEvent("contact_cta_click", { ...context, cta_target: "contact" });
          return;
        }

        if (url.origin === window.location.origin && url.pathname === "/downloads") {
          trackGaEvent("download_page_cta_click", { ...context, cta_target: "downloads" });
          return;
        }

        if (url.origin === window.location.origin && url.pathname === "/trial/pos") {
          trackGaEvent("trial_cta_click", context);
          return;
        }

        if (url.origin === window.location.origin && url.pathname === "/register-store") {
          trackGaEvent("begin_signup", {
            ...context,
            signup_type: "cpipos_store",
          });
          return;
        }

        if (/cp-ipos-web\.vercel\.app$/i.test(url.hostname)) {
          trackGaEvent("demo_launch", {
            ...context,
            demo_product: "cpipos",
          });
        }
      } catch {
        // Ignore malformed or non-standard links.
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
