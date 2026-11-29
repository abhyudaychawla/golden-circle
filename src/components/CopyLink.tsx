"use client";

import { useState } from "react";

/** Small "Copy link" button. Falls back to a prompt where the clipboard API is blocked. */
export default function CopyLink({ url, className = "" }: { url: string; className?: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this link:", url);
    }
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  }

  return (
    <button type="button" onClick={copy} className={className} aria-label="Copy bet link">
      {done ? "Copied ✓" : "Copy link"}
    </button>
  );
}
