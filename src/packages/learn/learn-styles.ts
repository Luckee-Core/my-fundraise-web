/** Shared layout tokens for the /learn system overview (copied from sibling Luckee apps, ADR 025). */
export const learnStyles = {
  page: `min-h-screen bg-background text-foreground antialiased`,
  header: `sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur`,
  headerInner: `
    mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3
    sm:px-8
  `,
  headerLinks: `flex flex-wrap items-center gap-4 text-sm`,
  headerLink: `cursor-pointer text-muted-foreground hover:text-foreground transition-colors`,
  layout: `
    mx-auto max-w-7xl px-5 py-10
    sm:px-8
    lg:flex lg:gap-12
  `,
  aside: `
    hidden shrink-0
    lg:block lg:w-52
  `,
  asideNav: `sticky top-24 flex flex-col gap-1 text-sm`,
  asideLink: `cursor-pointer py-0.5 text-muted-foreground hover:text-primary transition-colors`,
  main: `min-w-0 max-w-3xl flex-1`,
  mobileNav: `
    mb-10 flex flex-wrap gap-2 text-xs
    lg:hidden
  `,
  mobileNavLink: `
    cursor-pointer rounded-full border border-border px-3 py-1 text-muted-foreground
    hover:border-primary hover:text-primary
  `,
  kicker: `kicker`,
  h1: `mt-3 text-3xl font-semibold tracking-tight`,
  section: `mb-14 scroll-mt-24 border-b border-border pb-14 last:border-0`,
  h2: `text-2xl font-semibold tracking-tight`,
  h3: `mt-8 text-lg font-semibold`,
  lead: `mt-4 text-muted-foreground leading-relaxed`,
  p: `mt-4 text-sm text-muted-foreground leading-relaxed`,
  ul: `mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground`,
  ol: `mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground`,
  code: `rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground`,
  codeBlock: `
    mt-4 overflow-x-auto whitespace-pre rounded-lg border border-border bg-muted/50 p-4 font-mono
    text-xs text-foreground
  `,
  callout: `mt-6 rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm leading-relaxed`,
  calloutTitle: `font-semibold text-foreground`,
  tableWrap: `mt-6 overflow-x-auto rounded-lg border border-border`,
  table: `w-full text-left text-sm`,
  th: `border-b border-border bg-muted/50 px-3 py-2 font-medium text-foreground`,
  td: `border-b border-border px-3 py-2 align-top text-muted-foreground`,
  link: `cursor-pointer font-medium text-primary hover:underline`,
} as const;
