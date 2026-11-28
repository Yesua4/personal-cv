"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const finish = () => (timer = setTimeout(() => setDone(true), 400));
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, []);

  return (
    <div className={`loader${done ? " done" : ""}`} aria-hidden={done}>
      <span>Loading portfolio…</span>
    </div>
  );
}
