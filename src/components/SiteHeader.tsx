'use client';

import Link from 'next/link';
import type { ClassId, SiteConfig } from '@/types/content';

interface SiteHeaderProps {
  site: SiteConfig;
  mode?: 'home' | 'reader';
  onQuickSelect?: (classId: ClassId, tab: 'notes' | 'pyqs' | 'models') => void;
  onDownloadPdf?: () => void;
}

export function SiteHeader({
  site,
  mode = 'home',
  onQuickSelect,
  onDownloadPdf,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <Link href="/" className="flex items-center gap-gutter-sm text-light-on-surface">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary text-light-on-primary">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              functions
            </span>
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-none">
              {site.brand.name}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant">
              {site.brand.subtitle}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {mode === 'home' ? (
            <>
              <a
                href="#study-hub"
                className="font-body text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Classes 6–12
              </a>
              <a
                href="#study-hub"
                onClick={() => onQuickSelect?.('10', 'notes')}
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Chapter Notes
              </a>
              <a
                href="#study-hub"
                onClick={() => onQuickSelect?.('10', 'pyqs')}
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Previous Year Papers
              </a>
              <a
                href="#study-hub"
                onClick={() => onQuickSelect?.('10', 'models')}
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Model Test Papers
              </a>
              <a
                href="#teacher-section"
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Home Tuition
              </a>
            </>
          ) : (
            <>
              <Link
                href="/#study-hub"
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Classes 6–12
              </Link>
              <a
                href="#notes-body"
                className="font-body text-label-lg text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Chapter Notes
              </a>
              <Link
                href="/?tab=pyqs#study-hub"
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Previous Year Papers
              </Link>
              <Link
                href="/?tab=models#study-hub"
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Model Test Papers
              </Link>
              <Link
                href="/#teacher-section"
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                Home Tuition
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          {mode === 'home' ? (
            <button
              type="button"
              onClick={() => {
                onQuickSelect?.('10', 'models');
                document.getElementById('study-hub')?.scrollIntoView({ behavior: 'smooth' });
              }}
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                assignment
              </span>
              <span className="font-body text-label-md">2026 Sample Papers</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onDownloadPdf}
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span className="font-body text-label-md">Download Notes PDF</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
