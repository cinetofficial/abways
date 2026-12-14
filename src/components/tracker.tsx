"use client";

import { useEffect } from "react";

// Stores the first landing page and UTM parameters for the session, used by enquiry forms.
export function SourceTracker() {
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("abw_landing")) sessionStorage.setItem("abw_landing", window.location.pathname + window.location.search);
      const q = new URLSearchParams(window.location.search);
      for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
        const v = q.get(k);
        if (v) sessionStorage.setItem(k, v);
      }
    } catch {
      /* storage unavailable */
    }
  }, []);
  return null;
}
