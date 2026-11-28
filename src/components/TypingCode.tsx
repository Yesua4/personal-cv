"use client";

import { useEffect, useState } from "react";

// Types the hero code card out one character at a time.
export default function TypingCode({ text }: { text: string }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const type = () => {
      setShown(text.slice(0, ++i));
      if (i < text.length) timer = setTimeout(type, 22);
    };
    type();
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div className="editor" aria-label="Profile summary as code">
      <div className="dots">
        <i />
        <i />
        <i />
      </div>
      <pre>
        {shown}
        <span className="caret" aria-hidden="true" />
      </pre>
    </div>
  );
}
