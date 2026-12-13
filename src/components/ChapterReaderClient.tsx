'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { PracticeExerciseSection } from '@/components/PracticeExerciseSection';
import type { ChapterData, ClassContent, SiteConfig } from '@/types/content';

interface ChapterReaderClientProps {
  site: SiteConfig;
  classContent: ClassContent;
  chapter: ChapterData;
  prevChapter: ChapterData | null;
  nextChapter: ChapterData | null;
}

export function ChapterReaderClient({
  site,
  classContent,
  chapter,
  prevChapter,
  nextChapter,
}: ChapterReaderClientProps) {
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const ex of chapter.workedExamples) {
      initial[ex.id] = !!ex.defaultOpen;
    }
    return initial;
  });

  const [openPyqSolutions, setOpenPyqSolutions] = useState<Record<string, boolean>>({});
  const [pdfToastVisible, setPdfToastVisible] = useState(false);

  function toggleSolution(id: string) {
    setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function togglePyqSolution(id: string) {
    setOpenPyqSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function triggerPdfDownload() {
    setPdfToastVisible(true);
    if (chapter.pdfUrl) {
      window.open(chapter.pdfUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    window.print();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader site={site} mode="reader" onDownloadPdf={triggerPdfDownload} />

      {/* Chapter Header Strip */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
            >
              <Link
                href={`/?class=${classContent.classId}#study-hub`}
                className="inline-flex items-center gap-gutter-xs text-light-primary hover:underline"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span>Class {classContent.classId} Chapters</span>
              </Link>
              <span>/</span>
              <span>{chapter.unit}</span>
              <span>/</span>
              <span className="text-light-on-surface font-medium">
                {chapter.code}: {chapter.title}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-mono text-mono-md px-gutter-sm py-0.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary tabular-nums">
                NCERT 2025–26
              </span>
              <span className="font-mono text-mono-md px-gutter-sm py-0.5 rounded bg-light-secondary-container text-light-on-secondary-container tabular-nums">
                {chapter.marks} Weightage
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-light-on-surface">
                {chapter.code}: {chapter.title}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                Prepared by <span className="text-light-on-surface font-medium">{site.teacher.name}</span> • {chapter.desc}
              </p>
            </div>
            {pdfToastVisible && (
              <span
                id="pdf-toast"
                className="px-gutter-md py-2 rounded bg-light-surface-container-lowest border border-success font-body text-body-sm text-success"
              >
                {chapter.code} {chapter.title} PDF is ready!
              </span>
            )}
          </div>

          {/* Jump Pills */}
          <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs no-print">
            <a
              href="#sec-standard-form"
              className="px-gutter-md py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md"
            >
              1. Key Concepts
            </a>
            <a
              href="#sec-formula"
              className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-body text-label-md"
            >
              2. Formulas &amp; Theorems
            </a>
            <a
              href="#sec-examples"
              className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-body text-label-md"
            >
              3. Solved Examples
            </a>
            <a
              href="#sec-pyqs"
              className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-body text-label-md"
            >
              4. Board PYQs
            </a>
            <a
              href="#sec-practice"
              className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-container font-body text-label-md"
            >
              5. Practice Exercise
            </a>
          </div>
        </div>
      </section>

      {/* Main 2-Column Reader */}
      <main
        id="notes-body"
        className="flex-1 max-w-6xl w-full mx-auto px-gutter-md md:px-page-margin py-gutter-xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left 8 Cols: Notes Content */}
          <article className="lg:col-span-8 flex flex-col gap-gutter-xl">
            {/* Section 1: Concepts */}
            <section
              id="sec-standard-form"
              className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {chapter.conceptSection.heading}
                </h2>
                <span className="font-mono text-mono-md text-light-secondary">
                  {chapter.conceptSection.badge}
                </span>
              </div>

              <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
                {chapter.conceptSection.intro}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {chapter.conceptSection.boxes.map((box, idx) => {
                  const titleColor =
                    box.tone === 'success'
                      ? 'text-success'
                      : box.tone === 'error'
                        ? 'text-light-error'
                        : 'text-light-secondary';
                  return (
                    <div
                      key={idx}
                      className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
                    >
                      <span className={`font-body text-label-md ${titleColor}`}>
                        {box.title}
                      </span>
                      <ul className="font-mono text-mono-md text-light-on-surface flex flex-col gap-gutter-xs">
                        {box.items.map((item, iIdx) => (
                          <li key={iIdx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Section 2: Formulas & Theorems */}
            <section
              id="sec-formula"
              className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {chapter.formulaSection.heading}
                </h2>
                <span className="font-mono text-mono-md text-light-primary">
                  {chapter.formulaSection.badge}
                </span>
              </div>

              <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-primary flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-primary">
                  {chapter.formulaSection.calloutTitle}
                </span>
                <p className="font-mono text-title-lg text-light-on-surface tabular-nums">
                  {chapter.formulaSection.calloutFormula}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {chapter.formulaSection.calloutNote}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                      {chapter.formulaSection.table.headers.map((header, hIdx) => (
                        <th
                          key={hIdx}
                          className="py-2.5 px-gutter-md font-body text-label-md text-light-on-surface"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="font-body text-body-md text-light-on-surface-variant divide-y divide-light-outline-variant">
                    {chapter.formulaSection.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 px-gutter-md ${
                              cIdx === 0
                                ? 'font-mono text-mono-md text-light-on-surface'
                                : cIdx === 1
                                  ? 'text-light-on-surface'
                                  : ''
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 3: Worked Examples */}
            <section
              id="sec-examples"
              className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  3. Step-by-Step Worked Examples
                </h2>
                <span className="font-mono text-mono-md text-light-secondary">NCERT + EXAM</span>
              </div>

              {chapter.workedExamples.map((ex, idx) => {
                const isOpen = !!openSolutions[ex.id];
                return (
                  <div
                    key={ex.id}
                    className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm"
                  >
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        className={`font-mono text-mono-md ${
                          idx % 2 === 0 ? 'text-light-primary' : 'text-light-secondary'
                        }`}
                      >
                        {ex.tag}
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                        {ex.marks}
                      </span>
                    </div>
                    <p className="font-body text-title-md text-light-on-surface">{ex.question}</p>
                    <button
                      type="button"
                      onClick={() => toggleSolution(ex.id)}
                      className="self-start inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-container font-body text-label-md cursor-pointer no-print"
                    >
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        visibility
                      </span>
                      <span>
                        {isOpen ? 'Hide Step-by-Step Solution' : 'Show Step-by-Step Solution'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface flex flex-col gap-gutter-xs">
                        {ex.steps.map((step, sIdx) => (
                          <span key={sIdx}>{step}</span>
                        ))}
                        <span className="text-light-primary font-semibold">{ex.answer}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </section>

            {/* Section 4: Selected CBSE Board PYQs */}
            <section
              id="sec-pyqs"
              className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  4. Selected CBSE Board PYQs ({chapter.code})
                </h2>
                <span className="font-mono text-mono-md text-light-tertiary">2020–2024</span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {chapter.boardPyqs.map((pyq) => {
                  const solOpen = !!openPyqSolutions[pyq.id];
                  return (
                    <div
                      key={pyq.id}
                      className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
                    >
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                          {pyq.yearTag}
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {pyq.marks}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface">{pyq.question}</p>
                      <p className="font-mono text-mono-md text-light-on-surface-variant">
                        {pyq.hint}
                      </p>
                      {pyq.steps && pyq.steps.length > 0 && (
                        <>
                          <button
                            type="button"
                            onClick={() => togglePyqSolution(pyq.id)}
                            className="self-start inline-flex items-center gap-gutter-xs mt-1 font-body text-label-md text-light-primary hover:underline cursor-pointer no-print"
                          >
                            <span>{solOpen ? 'Hide Marking Solution' : 'View Marking Solution'}</span>
                          </button>
                          {solOpen && (
                            <div className="p-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface flex flex-col gap-gutter-xs">
                              {pyq.steps.map((s, sIdx) => (
                                <span key={sIdx}>{s}</span>
                              ))}
                              {pyq.answer && (
                                <span className="text-light-primary font-semibold">
                                  Answer: {pyq.answer}
                                </span>
                              )}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Section 5: Interactive Practice Exercise */}
            <PracticeExerciseSection
              chapterTitle={chapter.title}
              exercises={chapter.practiceExercises}
            />

            {/* Previous / Next Chapter Navigation */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-md pt-gutter-sm no-print">
              {prevChapter ? (
                <Link
                  href={`/notes/${classContent.classId}/${prevChapter.slug}`}
                  className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex items-center gap-gutter-sm"
                >
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    arrow_back
                  </span>
                  <div className="flex flex-col">
                    <span className="font-mono text-mono-md text-light-on-surface-variant">
                      PREVIOUS CHAPTER
                    </span>
                    <span className="font-body text-title-md text-light-on-surface">
                      {prevChapter.code}: {prevChapter.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <Link
                  href={`/?class=${classContent.classId}#study-hub`}
                  className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex items-center gap-gutter-sm"
                >
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    arrow_back
                  </span>
                  <div className="flex flex-col">
                    <span className="font-mono text-mono-md text-light-on-surface-variant">
                      STUDY HUB
                    </span>
                    <span className="font-body text-title-md text-light-on-surface">
                      All Class {classContent.classId} Chapters
                    </span>
                  </div>
                </Link>
              )}

              {nextChapter ? (
                <Link
                  href={`/notes/${classContent.classId}/${nextChapter.slug}`}
                  className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex items-center justify-end gap-gutter-sm text-right"
                >
                  <div className="flex flex-col">
                    <span className="font-mono text-mono-md text-light-on-surface-variant">
                      NEXT CHAPTER
                    </span>
                    <span className="font-body text-title-md text-light-on-surface">
                      {nextChapter.code}: {nextChapter.title}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              ) : (
                <Link
                  href={`/?class=${classContent.classId}&tab=models#study-hub`}
                  className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex items-center justify-end gap-gutter-sm text-right"
                >
                  <div className="flex flex-col">
                    <span className="font-mono text-mono-md text-light-on-surface-variant">
                      NEXT STEP
                    </span>
                    <span className="font-body text-title-md text-light-on-surface">
                      Class {classContent.classId} Model Test Papers
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              )}
            </div>
          </article>

          {/* Right 4 Cols: Sticky Study Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md lg:sticky lg:top-24">
            {/* Quick Formula Cheat Sheet */}
            <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Quick Formula Card
                </h3>
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  functions
                </span>
              </div>
              <ul className="font-mono text-mono-md text-light-on-surface-variant flex flex-col gap-gutter-xs">
                {chapter.quickFormulas.map((formula, fIdx) => (
                  <li
                    key={fIdx}
                    className="p-gutter-sm rounded bg-light-surface-container-low text-light-on-surface"
                  >
                    {formula}
                  </li>
                ))}
              </ul>
            </div>

            {/* Class Chapter Index */}
            <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Class {classContent.classId} Chapters
              </h3>
              <nav aria-label={`Class ${classContent.classId} chapters`} className="flex flex-col gap-gutter-xs">
                {classContent.notes.map((ch) => {
                  const isActive = ch.slug === chapter.slug;
                  return (
                    <Link
                      key={ch.slug}
                      href={`/notes/${classContent.classId}/${ch.slug}`}
                      className={
                        isActive
                          ? 'px-gutter-sm py-2 rounded bg-light-surface-container-low border border-light-primary text-light-primary font-body text-label-lg'
                          : 'px-gutter-sm py-2 rounded text-light-on-surface-variant hover:bg-light-surface-container-low font-body text-body-md'
                      }
                    >
                      {ch.code} • {ch.title}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Teacher Doubt & Home Tuition CTA */}
            <div className="p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-light-outline-variant shrink-0">
                  <img
                    src={site.teacher.photoPath}
                    alt={site.teacher.name}
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-title-md text-light-on-surface">
                    {site.teacher.name}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {site.teacher.shortBio}
                  </span>
                </div>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {Number(classContent.classId) <= 10
                  ? `Need 1-on-1 help with ${chapter.title} or Class ${classContent.classId} Maths prep? Book a home tuition trial in South Delhi or online.`
                  : 'Looking for 1-on-1 CBSE Maths home tuition (Classes 6–10) in South Delhi or online? Book a trial class with Shivam Sir.'}
              </p>
              <div className="flex flex-col gap-gutter-xs">
                <Link
                  href="/#teacher-section"
                  className="w-full inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-body text-label-md transition-colors duration-state-change ease-state-change"
                >
                  Book Home Tuition Trial
                </Link>
                <a
                  href={site.teacher.telHref}
                  className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container font-mono text-mono-md tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-secondary"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span>{site.teacher.phoneDigits}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter site={site} mode="reader" />
    </div>
  );
}
