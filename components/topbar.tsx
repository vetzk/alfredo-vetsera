import Link from "next/link";
import React from "react";

export default function TopBar() {
  return (
    <div
      id="top"
      className="absolute top-0 left-0 z-50 w-full bg-transparent px-5 py-4 md:p-5"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="shrink-0 text-xs uppercase tracking-wide text-background md:text-sm">
          Alfredo Vetsera
        </p>

        <p className="hidden min-w-0 truncate text-center text-sm uppercase text-background/80 md:block">
          Full Stack Developer · EST 2024
        </p>

        <Link
          href="#contact"
          className="shrink-0 text-xs uppercase tracking-wide text-background transition-colors hover:text-accent md:text-sm"
        >
          <span className="md:hidden">Hire me</span>
          <span className="hidden md:inline">Available for hire</span>
        </Link>
      </div>

      <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-background/70 md:hidden">
        Full Stack Developer · EST 2024
      </p>
    </div>
  );
}
