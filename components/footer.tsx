import React from "react";
import ContactRow from "./contact-row";

export default function Footer() {
  return (
    <div
      id="contact"
      className="border-t border-foreground/20 bg-ink text-background"
    >
      <div className="px-6 md:px-10 py-24 md:py-40">
        <div className="eyebrow text-background/60">§ 06 — Contact</div>
        <h2 className="display-xl mt-8 text-background">
          Let&apos;s make
          <br />
          <span className="font-serif italic normal-case">something</span>{" "}
          lasting.
        </h2>

        <div className="mt-16 grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-6">
            <p className="text-background/80 max-w-lg text-[15px] leading-relaxed">
              I take on a small number of engagements each quarter. If you have
              a product worth building carefully, write to me — a few sentences
              is enough to begin.
            </p>
            <a
              href="mailto:vetseraalfredo@gmail.com"
              className="mt-10 inline-flex items-center gap-3 font-display uppercase text-2xl md:text-4xl tracking-tight border-b border-background/40 pb-2"
            >
              vetseraalfredo@gmail.com
              <span className="text-accent">↗</span>
            </a>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col gap-8">
            <ContactRow
              k="Email"
              v="vetseraalfredo@gmail.com"
              href="mailto:vetseraalfredo@gmail.com"
            />
            <ContactRow
              k="Phone"
              v="+62 812-8080-1994"
              href="https://wa.me/6281280801994"
            />
            <ContactRow k="Address" v="Surabaya, Indonesia" />
            <ContactRow
              k="LinkedIn"
              v="alfredo-vetsera"
              href="https://www.linkedin.com/in/alfredo-vetsera"
            />
          </div>
        </div>
      </div>

      <footer className="border-t border-background/15 px-6 md:px-10 py-6 flex flex-col md:flex-row justify-between gap-2 text-[11px] tracking-[0.2em] uppercase text-background/60">
        <div>© 2026 Alfredo Vetsera. All rights considered.</div>
        <div>Surabaya → Everywhere</div>
      </footer>
    </div>
  );
}
