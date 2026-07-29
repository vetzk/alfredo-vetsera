import React from "react";

export default function ContactRow({
  k,
  v,
  href,
}: {
  k: string;
  v: string;
  href?: string;
}) {
  const value = (
    <div className="mt-2 font-display uppercase tracking-tight text-lg text-background transition-colors group-hover:text-accent">
      {v}
    </div>
  );

  return (
    <div className="border-t border-background/20 pt-4">
      <div className="eyebrow text-background/60">{k}</div>
      {href ? (
        <a
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          className="group block"
        >
          {value}
        </a>
      ) : (
        value
      )}
    </div>
  );
}
