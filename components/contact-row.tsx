import React from "react";

export default function ContactRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-background/20 pt-4">
      <div className="eyebrow text-background/60">{k}</div>
      <div className="mt-2 font-display uppercase tracking-tight text-lg text-background">
        {v}
      </div>
    </div>
  );
}
