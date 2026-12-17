"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Product pages share a dynamic route segment with collection pages.
 * On entry to a product detail route, explicitly start at the top of the
 * product information. The component is absent from collection pages, so
 * category-page scroll restoration and browser Back behavior remain intact.
 */
export function ProductDetailScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
