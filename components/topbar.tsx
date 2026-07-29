import Link from "next/link";
import React from "react";

export default function TopBar() {
  return (
    <div
      id="top"
      className="w-full absolute top-0 left-0 flex justify-between items-center bg-transparent p-5 z-50"
    >
      <p className="text-sm text-background uppercase">Alfredo Vetsera</p>
      <p className="text-sm text-background/80 uppercase">
        Full Stack Developer | EST 2024
      </p>
      <Link href="#contact" className="text-sm text-background uppercase">
        Available for hire
      </Link>
    </div>
  );
}
