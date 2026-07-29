import Link from "next/link";
import React from "react";

const nav = [
  {
    label: "Index",
    href: "#",
  },
  {
    label: "Work",
    href: "#work",
  },
  {
    label: "Studio",
    href: "#studio",
  },
  {
    label: "Craft",
    href: "#craft",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  return (
    <nav
      aria-label="Primary"
      className="fixed left-5 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-start gap-5 md:flex"
    >
      {nav.map((item, index) => (
        <div key={item.href} className="flex items-center gap-3">
          <p className="text-sm text-muted-foreground">0{index + 1}</p>
          <div className="h-px w-4 bg-border" />
          <Link
            href={item.href}
            className="text-xs uppercase tracking-wide transition-colors hover:text-accent"
          >
            {item.label}
          </Link>
        </div>
      ))}
    </nav>
  );
}
