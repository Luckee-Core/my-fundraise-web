import { LEARN_NAV_LINKS } from '../content/learn-content';
import { learnStyles } from '../learn-styles';

type LearnSectionNavProps = {
  variant: 'aside' | 'mobile';
};

/**
 * In-page anchor navigation for /learn sections.
 */
export const LearnSectionNav = ({ variant }: LearnSectionNavProps) => {
  const isMobile = variant === 'mobile';
  return (
    <nav
      className={isMobile ? learnStyles.mobileNav : learnStyles.asideNav}
      aria-label="Learn sections"
    >
      {LEARN_NAV_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={isMobile ? learnStyles.mobileNavLink : learnStyles.asideLink}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
};
