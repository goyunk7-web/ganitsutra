'use client';

import Link from 'next/link';
import type { ClassId, SiteConfig } from '@/types/content';

interface SiteFooterProps {
  site: SiteConfig;
  mode?: 'home' | 'reader';
  onSelectClass?: (classId: ClassId) => void;
}

export function SiteFooter({ site, mode = 'home', onSelectClass }: SiteFooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-lg text-light-on-surface">
            {site.brand.name}
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {mode === 'home'
              ? site.brand.footerTagline
              : `CBSE Class 6–12 Mathematics Notes, PYQs & Model Test Papers • By ${site.teacher.name} (${site.teacher.location})`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg">
          {mode === 'home' && onSelectClass ? (
            <>
              <a
                href="#study-hub"
                onClick={() => onSelectClass('6')}
                className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary"
              >
                Class 6–8
              </a>
              <a
                href="#study-hub"
                onClick={() => onSelectClass('10')}
                className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary"
              >
                Class 10 Board
              </a>
              <a
                href="#study-hub"
                onClick={() => onSelectClass('12')}
                className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary"
              >
                Class 12 Board
              </a>
            </>
          ) : (
            <>
              <Link
                href="/?class=6#study-hub"
                className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary"
              >
                Class 6–8
              </Link>
              <Link
                href="/?class=10#study-hub"
                className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary"
              >
                Class 10 Board
              </Link>
              <Link
                href="/?class=12#study-hub"
                className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary"
              >
                Class 12 Board
              </Link>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
