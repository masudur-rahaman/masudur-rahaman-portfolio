"use client";

import useSmoothScroll from "@/hooks/useSmoothScroll";

export default function SmoothWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  useSmoothScroll();
  return <>{children}</>;
}
