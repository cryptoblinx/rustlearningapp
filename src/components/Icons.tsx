import type { ReactNode } from "react";

export type IconName =
  | "today"
  | "path"
  | "board"
  | "map"
  | "check"
  | "alert"
  | "play"
  | "next"
  | "shield"
  | "lock"
  | "timer"
  | "coffee"
  | "chat"
  | "external"
  | "book";

export function Icon({ name }: { name: IconName }) {
  const common = {
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    className: "icon",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "today":
      return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" /></svg>;
    case "path":
      return <svg {...common}><path d="M6 6h12M6 12h8M6 18h10" /></svg>;
    case "board":
      return <svg {...common}><rect x="3.5" y="4" width="5" height="16" rx="1.2" /><rect x="9.5" y="4" width="5" height="10" rx="1.2" /><rect x="15.5" y="4" width="5" height="13" rx="1.2" /></svg>;
    case "map":
      return <svg {...common}><path d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2Z" /><path d="M9 4v14M15 6v14" /></svg>;
    case "check":
      return <svg {...common}><path d="m5 12 4.5 4.5L19 7" /></svg>;
    case "alert":
      return <svg {...common}><path d="M12 8v5" /><path d="M12 16.5h.01" /><circle cx="12" cy="12" r="8" /></svg>;
    case "play":
      return <svg {...common}><path d="m8 6 10 6-10 6Z" /></svg>;
    case "next":
      return <svg {...common}><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 2" /></svg>;
    case "shield":
      return <svg {...common}><path d="M12 3.5 19 6.5v5.2c0 4.2-2.8 7.2-7 8.8-4.2-1.6-7-4.6-7-8.8V6.5Z" /></svg>;
    case "lock":
      return <svg {...common}><rect x="6" y="10.5" width="12" height="9" rx="1.5" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></svg>;
    case "timer":
      return <svg {...common}><circle cx="12" cy="13" r="7" /><path d="M12 13V9.5M9 3.5h6M18.5 6.5l-1.2 1.2" /></svg>;
    case "coffee":
      return <svg {...common}><path d="M5 8h11v6.5A4.5 4.5 0 0 1 11.5 19h-2A4.5 4.5 0 0 1 5 14.5Z" /><path d="M16 9h1.5A2.5 2.5 0 0 1 20 11.5 2.5 2.5 0 0 1 17.5 14H16" /></svg>;
    case "chat":
      return <svg {...common}><path d="M5 6.5h14v9H8l-3 2.5Z" /></svg>;
    case "external":
      return <svg {...common}><path d="M10 6H6.5v11.5H18V14" /><path d="M13 6h5v5M18 6l-7 7" /></svg>;
    case "book":
      return <svg {...common}><path d="M5 5.5h6.5A2.5 2.5 0 0 1 14 8v11H7.5A2.5 2.5 0 0 0 5 21.5Z" /><path d="M19 5.5h-6.5A2.5 2.5 0 0 0 10 8v11h6.5A2.5 2.5 0 0 1 19 21.5Z" /></svg>;
  }
}

export function LinkOut({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="out" href={href} target="_blank" rel="noreferrer">
      {children}
      <Icon name="external" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
