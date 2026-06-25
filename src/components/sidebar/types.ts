export type SidebarLink = {
  name: string;
  href: string;
  activePathPrefixes?: string[];
};

export type SidebarSection = {
  title: string;
  links: SidebarLink[];
};
