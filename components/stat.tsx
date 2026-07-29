import React from "react";

export default function Stat({ v, k }: { v: string; k: string }) {
  return (
    <div>
      <div className="font-display text-4xl tracking-tight">{v}</div>
      <div className="eyebrow text-muted-foreground mt-1">{k}</div>
    </div>
  );
}
