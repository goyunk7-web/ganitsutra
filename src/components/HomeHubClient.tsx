'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { StudyPreviewModal, type ModalPayload } from '@/components/StudyPreviewModal';
import type {
  ChapterData,
  ClassContent,
  ClassId,
  PaperResource,
  SiteConfig,
} from '@/types/content';

type StudyTab = 'notes' | 'pyqs' | 'models';

interface HomeHubClientProps {
  site: SiteConfig;
  classMap: Record<ClassId, ClassContent>;
  totalChapters: number;
}

const CLASSES: ClassId[] = ['6', '7', '8', '9', '10', '11', '12'];

export function HomeHubClient({ site, classMap, totalChapters }: HomeHubClientProps) {
  const [activeClass, setActiveClass] = useState<ClassId>('10');
  const [activeTab, setActiveTab] = useState<StudyTab>('notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [modal, setModal] = useState<ModalPayload | null>(null);

  // Home Tuition Trial Form State
  const [studentName, setStudentName] = useState('');
  const [tuitionClass, setTuitionClass] = useState('Class 10');
  const [tuitionMode, setTuitionMode] = useState('Home Visit (Sadiq Nagar / South Delhi)');
  const [studentPhone, setStudentPhone] = useState('');
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cls = params.get('class') as ClassId | null;
    const tab = params.get('tab') as StudyTab | null;
    if (cls && cls in classMap) {
      setActiveClass(cls);
    }
    if (tab && (tab === 'notes' || tab === 'pyqs' || tab === 'models')) {
      setActiveTab(tab);
    }
  }, [classMap]);

  const classData = classMap[activeClass];

  const filteredItems = useMemo(() => {
    const items = classData[activeTab] as Array<ChapterData | PaperResource>;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.unit.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [classData, activeTab, searchQuery]);

  // Cross-class search helper if user searches for something in another class (e.g. "Integrals" while on Class 10)
  const crossClassMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || filteredItems.length > 0) return [];
    const matches: Array<{ classId: ClassId; chapter: ChapterData }> = [];
    for (const cid of CLASSES) {
      for (const ch of classMap[cid].notes) {
        if (
          ch.title.toLowerCase().includes(q) ||
          ch.desc.toLowerCase().includes(q) ||
          ch.unit.toLowerCase().includes(q)
        ) {
          matches.push({ classId: cid, chapter: ch });
        }
      }
    }
    return matches.slice(0, 6);
  }, [searchQuery, filteredItems.length, classMap]);

  function selectClass(cls: ClassId) {
    setActiveClass(cls);
  }

  function switchTab(tab: StudyTab) {
    setActiveTab(tab);
  }

  function quickJump(cls: ClassId, tab: StudyTab, query: string) {
    setActiveClass(cls);
    setActiveTab(tab);
    setSearchQuery(query);
    document.getElementById('study-hub')?.scrollIntoView({ behavior: 'smooth' });
  }

  function openPaperModal(item: PaperResource) {
    setModal({
      title: item.title,
      eyebrow: `CLASS ${activeClass} • ${item.code} • ${item.marks}`,
      summary: item.desc,
      points:
        item.points.length > 0
          ? item.points
          : [
              'Section A: 18 MCQs + 2 Assertion-Reason questions (1 mark each)',
              'Section B & C: 5 Very Short Answer (2 marks) + 6 Short Answer (3 marks)',
              'Section D & E: 4 Long Answer (5 marks) + 3 Case-Study Questions (4 marks each)',
            ],
      pdfUrl: item.pdfUrl,
    });
  }

  function openFormulaSheet() {
    setModal({
      title: classData.formulaSheet.title,
      eyebrow: classData.formulaSheet.eyebrow,
      summary: classData.formulaSheet.summary,
      points: classData.formulaSheet.points,
    });
  }

  function handleTuitionSubmit(e: React.FormEvent) {
    e.preventDefault();
    const firstName = site.teacher.name.split(' ')[0];
    const message = [
      `Namaste ${firstName} Sir,`,
      `I’d like to book a Maths trial class via ${site.brand.name}.`,
      '',
      `*Name:* ${studentName.trim()}`,
      `*Class:* ${tuitionClass}`,
      `*Mode:* ${tuitionMode}`,
      `*Phone:* ${studentPhone.trim()}`,
      '',
      'Please share your available trial slots.',
    ].join('\n');

    const waUrl = `https://wa.me/${site.teacher.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setWhatsappLink(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  const tabNames: Record<StudyTab, string> = {
    notes: 'chapters',
    pyqs: 'previous year papers',
    models: 'model test papers',
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader
        site={site}
        mode="home"
        onQuickSelect={(cls, tab) => {
          setActiveClass(cls);
          setActiveTab(tab);
        }}
      />

      <main id="top" className="flex-1">
        {/* Hero & 3-Pillar Bento */}
        <section className="border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
              <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                <p className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {site.brand.syllabusTag}
                </p>
                <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                  Every CBSE Maths chapter, PYQ, and model paper in one place.
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                  Built for Class 6 to Class 12 students across India. Open chapter-wise notes, solve 10 years of CBSE board papers with marking schemes, and practice interactive exercises without creating an account.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                {/* Searchbar */}
                <form
                  data-component-id="searchbar-standard"
                  data-component-type="searchbar"
                  data-component-variant="standard"
                  role="search"
                  onSubmit={(e) => {
                    e.preventDefault();
                    document.getElementById('study-hub')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex items-center gap-gutter-sm p-gutter-xs pl-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant focus-within:border-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant text-title-lg"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <input
                    id="global-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search CBSE Maths chapters or papers"
                    placeholder="Search chapter or year (e.g. Quadratic, 2024)..."
                    className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                  />
                  <button
                    type="submit"
                    aria-label="Submit search"
                    className="inline-flex items-center justify-center px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span className="font-body text-label-md">Find</span>
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Popular:
                  </span>
                  <button
                    type="button"
                    onClick={() => quickJump('10', 'notes', 'Trigonometry')}
                    className="font-body text-label-md text-light-secondary hover:text-light-primary underline cursor-pointer"
                  >
                    Class 10 Trigonometry
                  </button>
                  <span className="text-light-outline-variant">•</span>
                  <button
                    type="button"
                    onClick={() => quickJump('12', 'notes', 'Integrals')}
                    className="font-body text-label-md text-light-secondary hover:text-light-primary underline cursor-pointer"
                  >
                    Class 12 Integrals
                  </button>
                  <span className="text-light-outline-variant">•</span>
                  <button
                    type="button"
                    onClick={() => quickJump('8', 'notes', '')}
                    className="font-body text-label-md text-light-secondary hover:text-light-primary underline cursor-pointer"
                  >
                    Class 8 Mensuration
                  </button>
                </div>
              </div>
            </div>

            {/* 3-Pillar Bento Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
              <button
                type="button"
                onClick={() => {
                  switchTab('notes');
                  document.getElementById('study-hub')?.scrollIntoView({ behavior: 'smooth' });
                }}
                data-component-id="card-elevated"
                data-component-type="card"
                data-component-variant="elevated"
                className="text-left p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change flex flex-col justify-between gap-gutter-md h-full cursor-pointer"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-headline-md text-light-primary"
                      aria-hidden="true"
                    >
                      menu_book
                    </span>
                    <span className="font-mono text-mono-md px-gutter-sm py-0.5 rounded bg-light-surface-container-low text-light-primary tabular-nums">
                      {totalChapters} Featured Chapters
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Chapter-wise Notes
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Crisp NCERT concept summaries, theorems, formula sheets, worked examples, and practice exercises.
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary">
                  Browse notes{' '}
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  switchTab('pyqs');
                  document.getElementById('study-hub')?.scrollIntoView({ behavior: 'smooth' });
                }}
                data-component-id="card-elevated"
                data-component-type="card"
                data-component-variant="elevated"
                className="text-left p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change flex flex-col justify-between gap-gutter-md h-full cursor-pointer"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-headline-md text-light-secondary"
                      aria-hidden="true"
                    >
                      history_edu
                    </span>
                    <span className="font-mono text-mono-md px-gutter-sm py-0.5 rounded bg-light-secondary-container text-light-on-secondary-container tabular-nums">
                      2015–2025
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Previous Year Papers
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    CBSE Board &amp; term question papers (Delhi &amp; All India sets) paired with official marking schemes.
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-secondary">
                  Open PYQ archive{' '}
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  switchTab('models');
                  document.getElementById('study-hub')?.scrollIntoView({ behavior: 'smooth' });
                }}
                data-component-id="card-elevated"
                data-component-type="card"
                data-component-variant="elevated"
                className="text-left p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change flex flex-col justify-between gap-gutter-md h-full cursor-pointer"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-headline-md text-light-tertiary"
                      aria-hidden="true"
                    >
                      timer
                    </span>
                    <span className="font-mono text-mono-md px-gutter-sm py-0.5 rounded bg-light-surface-container-low text-light-tertiary tabular-nums">
                      80 Marks • 3 Hrs
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Model Test Papers
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Latest CBSE pattern sample papers with case-study, assertion-reason, and step-by-step solutions.
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-tertiary">
                  Start model paper{' '}
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Interactive Class 6-12 Study Hub */}
        <section
          id="study-hub"
          className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-section flex flex-col gap-gutter-lg"
        >
          {/* Class Selector Bar */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Select your CBSE class
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Instant PDF &amp; web view • Zero login required
              </span>
            </div>

            <div
              id="class-pill-bar"
              role="group"
              aria-label="Select CBSE Class 6 to 12"
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              {CLASSES.map((cls) => {
                const isSelected = activeClass === cls;
                const isBoard = cls === '10' || cls === '12';
                return (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => selectClass(cls)}
                    data-component-id={isSelected ? 'chip-action' : 'chip-filter-unselected'}
                    data-component-type="chip"
                    data-component-variant="filter"
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full border transition-colors duration-state-change ease-state-change cursor-pointer ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="font-body text-label-md tabular-nums">Class {cls}</span>
                    {isBoard && (
                      <span
                        className={`font-mono text-mono-md px-1.5 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-light-primary-container text-light-on-primary-container'
                            : 'bg-light-surface-container-low text-light-primary'
                        }`}
                      >
                        Board
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Class Banner + Tabs */}
          <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <h3 id="active-class-title" className="font-headline text-headline-md text-light-on-surface">
                    Class {activeClass} Mathematics
                  </h3>
                  <span
                    id="active-class-badge"
                    className="font-mono text-mono-md px-gutter-sm py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container"
                  >
                    {classData.badge}
                  </span>
                </div>
                <p
                  id="active-class-subtitle"
                  className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                >
                  {classData.subtitle}
                </p>
              </div>

              {/* Tabs */}
              <div
                data-component-id="tabs-with-icon"
                data-component-type="tabs"
                data-component-variant="with-icon"
                className="shrink-0"
              >
                <div
                  role="tablist"
                  aria-label="Study modes"
                  className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant"
                >
                  {(
                    [
                      { id: 'notes', label: 'Chapter Notes', icon: 'menu_book' },
                      { id: 'pyqs', label: 'Previous Year Papers', icon: 'history_edu' },
                      { id: 'models', label: 'Model Test Papers', icon: 'assignment' },
                    ] as const
                  ).map((t) => {
                    const isActive = activeTab === t.id;
                    return (
                      <button
                        key={t.id}
                        role="tab"
                        id={`tab-btn-${t.id}`}
                        aria-selected={isActive}
                        aria-controls="panel-content-area"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => switchTab(t.id)}
                        className={
                          isActive
                            ? 'inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant transition-colors duration-state-change ease-state-change cursor-pointer'
                            : 'inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change cursor-pointer'
                        }
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          {t.icon}
                        </span>
                        <span className="font-body text-label-md">{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Active Resource Grid */}
            <div
              id="panel-content-area"
              role="tabpanel"
              aria-labelledby={`tab-btn-${activeTab}`}
              className="flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <p
                  id="results-count-label"
                  className="font-body text-body-sm text-light-on-surface-variant tabular-nums"
                >
                  Showing {filteredItems.length} {tabNames[activeTab]} for Class {activeClass}
                  {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
                </p>

                <button
                  type="button"
                  onClick={openFormulaSheet}
                  data-component-id="chip-with-icon"
                  data-component-type="chip"
                  data-component-variant="with-icon"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    functions
                  </span>
                  <span className="font-body text-label-md">Class Formula Sheet</span>
                </button>
              </div>

              <div
                id="resource-grid"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch"
              >
                {filteredItems.length === 0 ? (
                  <div className="col-span-full p-gutter-xl rounded-md bg-light-surface-container-low border border-light-outline-variant text-center flex flex-col items-center gap-gutter-md">
                    <span
                      className="material-symbols-outlined text-headline-lg text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      search_off
                    </span>
                    <p className="font-body text-title-md text-light-on-surface">
                      No matching {tabNames[activeTab]} found in Class {activeClass}
                    </p>
                    {crossClassMatches.length > 0 && (
                      <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          Found in other classes:
                        </span>
                        {crossClassMatches.map((m) => (
                          <Link
                            key={`${m.classId}-${m.chapter.slug}`}
                            href={`/notes/${m.classId}/${m.chapter.slug}`}
                            className="px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-body text-label-md hover:border-light-primary"
                          >
                            Class {m.classId}: {m.chapter.title}
                          </Link>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-body text-label-md cursor-pointer"
                    >
                      Clear Search
                    </button>
                  </div>
                ) : activeTab === 'notes' ? (
                  (filteredItems as ChapterData[]).map((item) => (
                    <article
                      key={item.slug}
                      data-component-id="card-action"
                      data-component-type="card"
                      data-component-variant="action"
                      className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change flex flex-col justify-between gap-gutter-md h-full"
                    >
                      <header className="flex flex-col gap-gutter-xs">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                            {item.code} • {item.unit}
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                            {item.marks}
                          </span>
                        </div>
                        <h4 className="font-body text-title-lg text-light-on-surface text-balance">
                          {item.title}
                        </h4>
                      </header>
                      <div>
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          {item.desc}
                        </p>
                      </div>
                      <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          {item.pages} • {item.practiceExercises.length} Practice Qs
                        </span>
                        <Link
                          href={`/notes/${activeClass}/${item.slug}`}
                          className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
                        >
                          <span className="font-body text-label-md">Read Notes</span>
                        </Link>
                      </footer>
                    </article>
                  ))
                ) : (
                  (filteredItems as PaperResource[]).map((item) => (
                    <article
                      key={item.id}
                      data-component-id="card-action"
                      data-component-type="card"
                      data-component-variant="action"
                      className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change flex flex-col justify-between gap-gutter-md h-full"
                    >
                      <header className="flex flex-col gap-gutter-xs">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                            {item.code} • {item.unit}
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                            {item.marks}
                          </span>
                        </div>
                        <h4 className="font-body text-title-lg text-light-on-surface text-balance">
                          {item.title}
                        </h4>
                      </header>
                      <div>
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          {item.desc}
                        </p>
                      </div>
                      <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          {item.pages}
                        </span>
                        <button
                          type="button"
                          onClick={() => openPaperModal(item)}
                          className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
                        >
                          <span className="font-body text-label-md">
                            {activeTab === 'pyqs' ? 'Open PYQ' : 'Start Mock'}
                          </span>
                        </button>
                      </footer>
                    </article>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Meet Your Teacher & Home Tuition */}
        <section id="teacher-section" className="border-t border-light-outline-variant bg-light-surface">
          <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-section flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-mono text-mono-md text-light-secondary">
                MEET YOUR EDUCATOR • {site.teacher.locationShort}
              </p>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Learn directly with {site.teacher.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
              {/* Teacher Profile & Proof */}
              <div className="lg:col-span-7 p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-gutter-lg">
                  <div className="w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border border-light-outline-variant bg-light-surface-container-low shrink-0">
                    <img
                      src={site.teacher.photoPath}
                      alt={`${site.teacher.name}, CBSE Maths Teacher`}
                      className="w-full h-full object-cover scale-110"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {site.teacher.name}
                      </h3>
                      <span className="font-mono text-mono-md px-gutter-sm py-0.5 rounded-full bg-light-surface-container-low text-light-primary">
                        {site.teacher.badge}
                      </span>
                    </div>
                    <p className="font-body text-title-md text-light-secondary">
                      {site.teacher.qualification}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {site.teacher.bio}
                    </p>
                  </div>
                </div>

                {/* Key Metrics (configured in content/config/site.json) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                  {site.sampleMetrics.map((metric, idx) => {
                    const accentClass =
                      metric.accent === 'primary'
                        ? 'text-light-primary'
                        : metric.accent === 'secondary'
                          ? 'text-light-secondary'
                          : 'text-light-tertiary';
                    return (
                      <div
                        key={idx}
                        className="p-gutter-md rounded bg-light-surface-container-low flex flex-col gap-gutter-xs"
                      >
                        <span className={`font-headline text-headline-md tabular-nums ${accentClass}`}>
                          {metric.value}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {metric.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Parent & Student Testimonials (configured in content/config/site.json) */}
                {site.sampleTestimonials.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    {site.sampleTestimonials.map((t, idx) => (
                      <blockquote
                        key={idx}
                        className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
                      >
                        <p className="font-body text-body-sm text-light-on-surface text-pretty">
                          “{t.quote}”
                        </p>
                        <footer className="font-body text-label-md text-light-on-surface-variant">
                          {t.author}
                        </footer>
                      </blockquote>
                    ))}
                  </div>
                )}
              </div>

              {/* Home Tuition Enquiry Card */}
              <div className="lg:col-span-5 p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Book a Home Tuition Trial
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {site.teacher.tuitionDescription} Call or WhatsApp{' '}
                    <a
                      href={site.teacher.telHref}
                      className="font-mono text-light-primary underline tabular-nums"
                    >
                      {site.teacher.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>

                <form onSubmit={handleTuitionSubmit} className="flex flex-col gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="tuition-name"
                      className="font-body text-label-md text-light-on-surface"
                    >
                      Student or Parent Name
                    </label>
                    <input
                      id="tuition-name"
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-0"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="tuition-class"
                        className="font-body text-label-md text-light-on-surface"
                      >
                        CBSE Class
                      </label>
                      <select
                        id="tuition-class"
                        value={tuitionClass}
                        onChange={(e) => setTuitionClass(e.target.value)}
                        className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-0"
                      >
                        <option value="Class 6">Class 6</option>
                        <option value="Class 7">Class 7</option>
                        <option value="Class 8">Class 8</option>
                        <option value="Class 9">Class 9</option>
                        <option value="Class 10">Class 10 (Board)</option>
                        <option value="Class 11">Class 11</option>
                        <option value="Class 12">Class 12 (Board)</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="tuition-mode"
                        className="font-body text-label-md text-light-on-surface"
                      >
                        Preferred Mode
                      </label>
                      <select
                        id="tuition-mode"
                        value={tuitionMode}
                        onChange={(e) => setTuitionMode(e.target.value)}
                        className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-0"
                      >
                        <option value="Home Visit (Sadiq Nagar / South Delhi)">Home Visit (Sadiq Nagar / South Delhi)</option>
                        <option value="Online 1-on-1">Online 1-on-1</option>
                        <option value="Small Group Batch">Small Group Batch</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="tuition-phone"
                      className="font-body text-label-md text-light-on-surface"
                    >
                      Your WhatsApp / Phone Number
                    </label>
                    <input
                      id="tuition-phone"
                      type="tel"
                      required
                      value={studentPhone}
                      onChange={(e) => setStudentPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-0"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm mt-gutter-xs">
                    <button
                      type="submit"
                      data-component-id="button-primary"
                      data-component-type="button"
                      data-component-variant="primary"
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
                    >
                      <span className="font-body text-label-md">Send on WhatsApp</span>
                    </button>
                    <a
                      href={site.teacher.telHref}
                      data-component-id="button-secondary"
                      data-component-type="button"
                      data-component-variant="secondary"
                      className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
                    >
                      <span
                        className="material-symbols-outlined text-title-md text-light-secondary"
                        aria-hidden="true"
                      >
                        call
                      </span>
                      <span className="font-mono text-mono-md tabular-nums">
                        {site.teacher.phoneDigits}
                      </span>
                    </a>
                  </div>

                  {whatsappLink && (
                    <div
                      id="tuition-success"
                      className="p-gutter-sm rounded bg-light-surface-container-lowest border border-success font-body text-body-sm text-success flex flex-col gap-gutter-xs"
                    >
                      <span>
                        WhatsApp message prepared for {site.teacher.name} ({site.teacher.phoneDisplay}).
                      </span>
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-label-md underline text-light-primary inline-flex items-center gap-gutter-xs"
                      >
                        <span>Open WhatsApp Chat</span>
                        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                          open_in_new
                        </span>
                      </a>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* All Classes 6-12 Directory */}
        <section className="border-t border-light-outline-variant bg-light-surface-container-low">
          <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Browse all CBSE classes
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Jump directly to middle school foundations (6–8), secondary (9–10), or senior secondary (11–12).
              </p>
            </div>

            <div
              id="class-directory-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
            >
              {CLASSES.map((cls) => {
                const info = classMap[cls];
                const isSelected = activeClass === cls;
                return (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => {
                      selectClass(cls);
                      document.getElementById('study-hub')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    data-component-id="card-interactive"
                    data-component-type="card"
                    data-component-variant="interactive"
                    className={`text-left p-gutter-md rounded-md border transition-colors duration-state-change ease-state-change flex flex-col justify-between gap-gutter-xs h-full cursor-pointer ${
                      isSelected
                        ? 'bg-light-surface-container-low border-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-gutter-sm w-full">
                      <h3 className="font-headline text-headline-md text-light-on-surface tabular-nums">
                        Class {cls}
                      </h3>
                      <span
                        className="material-symbols-outlined text-light-primary"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {info.badge} • Notes, PYQs &amp; Mocks
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        site={site}
        mode="home"
        onSelectClass={(cls) => {
          selectClass(cls);
          document.getElementById('study-hub')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <StudyPreviewModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
