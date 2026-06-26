import type { SidebarSection } from "./types";
import {
  BUSINESS_CONTEXT_PATH,
  GRAPHICS_PATH,
  GRAPHICS_STUDIO_PATH,
  INVESTOR_DETAIL_PAGE_PATH,
  INVESTORS_PATH,
  PITCH_DECKS_PATH,
} from "@/config/routes";

/** Flat primary nav: Investors, Graphics, Pitch Decks, Business Context. */
export const getAppSidebarSections = (): SidebarSection[] => [
  {
    title: "",
    links: [
      {
        name: "Investors",
        href: INVESTORS_PATH,
        activePathPrefixes: [INVESTORS_PATH, INVESTOR_DETAIL_PAGE_PATH],
      },
      {
        name: "Graphics",
        href: GRAPHICS_PATH,
        activePathPrefixes: [GRAPHICS_PATH, GRAPHICS_STUDIO_PATH],
      },
      {
        name: "Pitch Decks",
        href: PITCH_DECKS_PATH,
        activePathPrefixes: [PITCH_DECKS_PATH],
      },
      {
        name: "Business Context",
        href: BUSINESS_CONTEXT_PATH,
        activePathPrefixes: [BUSINESS_CONTEXT_PATH],
      },
    ],
  },
];
