"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Check, Clock, Code, Copy, Mail, MapPin } from "lucide-react";
import { SectionWrapper } from "../elements/compstruct";

const EMAIL = "ayushkumarlfs2@gmail.com";
const TZ = "Asia/Kolkata";

// minutes east of UTC for a timezone, e.g. +330 for IST
const offsetOf = (timeZone: string, d: Date) => {
  const local = new Date(d.toLocaleString("en-US", { timeZone }));
  return Math.round((local.getTime() - new Date(d.toLocaleString("en-US", { timeZone: "UTC" })).getTime()) / 60000);
};

function Row({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100">
        {icon}
      </span>
      {children}
    </div>
  );
}

function LocalTime() {
  const [now, setNow] = useState<Date | null>(null); // null on the server, avoids a hydration mismatch
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(id);
  }, []);
  if (!now) return <span className="truncate">--:-- --</span>;

  const diff = (offsetOf(TZ, now) + now.getTimezoneOffset()) / 60; // my zone minus the viewer's
  const rel = diff === 0 ? "same time" : `${Math.abs(diff)}h ${diff > 0 ? "ahead" : "behind"}`;
  return (
    <span className="truncate">
      {now.toLocaleTimeString("en-US", { timeZone: TZ, hour: "2-digit", minute: "2-digit" })}
      <span className="text-stone-400 dark:text-stone-500">{` // ${rel}`}</span>
    </span>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };
  return (
    <button
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email"}
      className="shrink-0 rounded-md p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:hover:bg-stone-900 dark:hover:text-stone-100"
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}

export default function Profile() {
  return (
    <SectionWrapper>
      <div className="grid grid-cols-1 md:grid-cols-2 text-sm text-stone-900 dark:text-stone-100">
        <div className="flex flex-col gap-4 p-4">
          <Row icon={<Code className="h-4 w-4" />}>
            <span className="truncate">Backend Engineer @ L&amp;T Technology Services</span>
          </Row>
          <Row icon={<Mail className="h-4 w-4" />}>
            <a href={`mailto:${EMAIL}`} className="truncate hover:underline underline-offset-4">
              {EMAIL}
            </a>
            <CopyEmail />
          </Row>
        </div>
        {/* dashed divider: top on mobile, left on desktop */}
        <div className="flex flex-col gap-4 p-4 border-t md:border-t-0 md:border-l border-dashed border-stone-300 dark:border-stone-800">
          <Row icon={<MapPin className="h-4 w-4" />}>
            <span className="truncate">India</span>
          </Row>
          <Row icon={<Clock className="h-4 w-4" />}>
            <LocalTime />
          </Row>
        </div>
      </div>
    </SectionWrapper>
  );
}
