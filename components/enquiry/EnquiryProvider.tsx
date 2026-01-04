"use client";

import { ReactNode } from "react";
import { EnquiryProvider } from "./EnquiryContext";

export default function EnquiryProviderWrapper({
  children,
}: {
  children: ReactNode;
}) {
  return <EnquiryProvider>{children}</EnquiryProvider>;
}
