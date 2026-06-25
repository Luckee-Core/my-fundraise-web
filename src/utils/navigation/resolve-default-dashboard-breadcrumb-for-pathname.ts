import type { BreadcrumbItem } from "@/model/breadcrumb";
import {
  GRAPHICS_PATH,
  GRAPHICS_STUDIO_PATH,
  INVESTOR_DETAIL_PAGE_PATH,
  INVESTORS_PATH,
  PITCH_DECKS_PATH,
} from "@/config/routes";

/** Fallback breadcrumb trail when a page has not registered Redux crumbs. */
export const resolveDefaultDashboardBreadcrumbForPathname = (pathname: string): BreadcrumbItem[] => {
  if (pathname === INVESTORS_PATH || pathname === INVESTOR_DETAIL_PAGE_PATH) {
    return [{ label: "Investors", href: INVESTORS_PATH }];
  }
  if (pathname === GRAPHICS_PATH || pathname === GRAPHICS_STUDIO_PATH) {
    return [{ label: "Graphics", href: GRAPHICS_PATH }];
  }
  if (pathname === PITCH_DECKS_PATH) {
    return [{ label: "Pitch Decks", href: PITCH_DECKS_PATH }];
  }
  return [];
};
