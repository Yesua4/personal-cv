"use client";

import { Download } from "lucide-react";
import { profile } from "@/data/cv";

/** Browsers name the saved PDF after document.title, so set a clean one while printing. */
function printCV() {
  const original = document.title;
  document.title = `${profile.name} - CV`;
  window.addEventListener("afterprint", () => (document.title = original), { once: true });
  window.print();
}

/** "Download PDF" button: opens the browser's print dialog (Save as PDF) with the résumé layout. */
export default function DownloadPDF({ className = "btn" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={printCV}>
      <Download aria-hidden="true" /> Download PDF
    </button>
  );
}
