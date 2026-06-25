"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Image, PanelLeft, PanelLeftClose, Presentation, Users } from "lucide-react";
import { INVESTORS_PATH } from "@/config/routes";
import { getAppSidebarSections } from "./get-app-sidebar-sections";

const navIcon = (name: string, active: boolean) => {
  const cls = active ? styles.navIconActive : styles.navIconIdle;
  switch (name) {
    case "Investors":
      return <Users className={cls} />;
    case "Graphics":
      return <Image className={cls} />;
    case "Pitch Decks":
      return <Presentation className={cls} />;
    default:
      return <Users className={cls} />;
  }
};

/** Collapsible flat sidebar for my-fundraise dashboard. */
export const Sidebar = () => {
  const pathname = usePathname();
  const sections = useMemo(() => getAppSidebarSections(), []);
  const [collapsed, setCollapsed] = useState(false);

  const isLinkActive = (href: string, prefixes?: string[]) => {
    const candidates = prefixes ?? [href];
    return candidates.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  };

  return (
    <aside className={styles.sidebar(collapsed)}>
      <div className={styles.logoArea}>
        <Link href={INVESTORS_PATH} className={styles.logoLink}>
          {!collapsed ? <span className={styles.logoText}>My Fundraise</span> : <span className={styles.logoMark}>MF</span>}
        </Link>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className={styles.collapseBtn}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeft className={styles.panelIcon} /> : <PanelLeftClose className={styles.panelIcon} />}
        </button>
      </div>

      <nav className={styles.nav}>
        {sections.map((section) => (
          <div key={section.title || "nav"} className={styles.navGroup}>
            {section.links.map((link) => {
              const active = isLinkActive(link.href, link.activePathPrefixes);
              return (
                <div key={link.href} className={styles.parentRow(active)}>
                  <Link href={link.href} className={styles.parentLink(collapsed)} title={link.name}>
                    {navIcon(link.name, active)}
                    {!collapsed ? <span className={styles.linkLabel}>{link.name}</span> : null}
                  </Link>
                </div>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
};

const styles = {
  sidebar: (collapsed: boolean) =>
    `${collapsed ? "w-16" : "w-56"} flex flex-col border-r border-zinc-800 bg-zinc-900 text-zinc-100 transition-all duration-200 shrink-0`,
  logoArea: `flex items-center justify-between px-3 py-4 border-b border-zinc-800 shrink-0`,
  logoLink: `flex items-center gap-2.5 min-w-0`,
  logoMark: `text-sm font-bold text-orange-400`,
  logoText: `truncate text-base font-semibold tracking-tight text-zinc-50`,
  collapseBtn: `shrink-0 rounded p-1 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100`,
  nav: `min-h-0 flex-1 space-y-0.5 overflow-y-auto px-2 py-3`,
  navGroup: `space-y-0.5`,
  parentRow: (active: boolean) =>
    `group flex items-center rounded-md ${active ? "bg-zinc-800 text-zinc-50" : "text-zinc-200 hover:bg-zinc-800/60"}`,
  parentLink: (collapsed: boolean) =>
    `flex min-w-0 flex-1 items-center gap-2 truncate px-2.5 py-2 text-sm font-medium ${collapsed ? "justify-center" : ""}`,
  linkLabel: `truncate`,
  navIconIdle: `h-4 w-4 shrink-0 text-zinc-500`,
  navIconActive: `h-4 w-4 shrink-0 text-orange-400`,
  panelIcon: `h-4 w-4`,
} as const;
