import React from "react";
import Navbar from "@/components/navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[1920px] mx-auto w-full">
      <Navbar />
      {children}
    </div>
  );
}
