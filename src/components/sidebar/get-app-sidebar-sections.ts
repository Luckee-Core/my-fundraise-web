import type { SidebarSection } from "./types";
import {
  GRAPHICS_PATH,
  GRAPHICS_STUDIO_PATH,
  INVESTOR_DETAIL_PAGE_PATH,
  INVESTORS_PATH,
  PITCH_DECKS_PATH,
} from "@/config/routes";

/** Flat primary nav: Investors, Graphics, Pitch Decks. */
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
    ],
  },
];
