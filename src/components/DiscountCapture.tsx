"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { setDiscountCode } from "@/lib/discountCode";

/** On any page, remember ?discount=CODE so it can be applied at checkout. */
function Capture() {
  const pathname = usePathname();
  const params = useSearchParams();
  useEffect(() => {
    const code = params?.get("discount");
    if (code) setDiscountCode(code.trim());
  }, [pathname, params]);
  return null;
}

export default function DiscountCapture() {
  // useSearchParams needs a Suspense boundary; the layout wraps this.
  return <Capture />;
}
