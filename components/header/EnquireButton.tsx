"use client";

import { useEnquiry } from "@/components/enquiry/EnquiryContext";

type Props = {
  condensed?: boolean;
};

export default function EnquireButton({ condensed = false }: Props) {
  const { openForm } = useEnquiry();

  return (
    <button
      onClick={openForm}
      className={`
        shrink-0
        rounded-full
        border
        transition-all
        duration-200
        ${
          condensed
            ? `
              px-4 py-1.5
              text-xs
              border-white/20
              text-neutral-200
              hover:bg-white/10
            `
            : `
              px-5 py-2
              text-sm
              border-white/30
              text-white
              hover:bg-white/10
            `
        }
      `}
    >
      Enquire
    </button>
  );
}
