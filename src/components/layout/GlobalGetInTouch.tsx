"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import GetInTouchSection from "../sections/GetInTouchSection";

interface GlobalGetInTouchProps {
  platformsSlot: ReactNode;
}

export default function GlobalGetInTouch({ platformsSlot }: GlobalGetInTouchProps) {
  const pathname = usePathname() ?? "";

  if (
    pathname.startsWith("/contact") ||
    pathname.startsWith("/platform") ||
    pathname.includes("/flow/")
  ) {
    return null;
  }

  return (
    <>
      {platformsSlot}
      <GetInTouchSection showForm={pathname === "/"} />
    </>
  );
}
