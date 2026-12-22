"use client";

import { useState } from "react";

/** The invite code, copied with a tap. */
export default function InviteCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      // Clipboard blocked: the code is still on screen to type.
    }
  };

  return (
    <button type="button" className="qv-code" onClick={copy}>
      <b>{code}</b>
      <span aria-live="polite">{copied ? "Copied" : "Copy code"}</span>
    </button>
  );
}
