'use client';

import { useState } from 'react';
import type { PracticeQuestion } from '@/types/content';

interface PracticeExerciseSectionProps {
  chapterTitle: string;
  exercises: PracticeQuestion[];
}

export function PracticeExerciseSection({
  chapterTitle,
  exercises,
}: PracticeExerciseSectionProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});

  const mcqs = exercises.filter((q) => q.type === 'mcq');
  const answeredCount = mcqs.filter((q) => selectedAnswers[q.id] !== undefined).length;
  const correctCount = mcqs.filter(
    (q) => q.type === 'mcq' && selectedAnswers[q.id] === q.correctIndex
  ).length;

  function handleSelectOption(questionId: string, optionIdx: number) {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  }

  function handleResetMcqs() {
    setSelectedAnswers({});
  }

  return (
    <section
      id="sec-practice"
      className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            5. Practice Exercise
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Test your understanding of {chapterTitle} with instant MCQ feedback &amp; step-by-step practice problems.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm">
          {mcqs.length > 0 && (
            <span className="font-mono text-mono-md px-gutter-sm py-0.5 rounded bg-light-secondary-container text-light-on-secondary-container tabular-nums">
              MCQs: {correctCount}/{mcqs.length}
            </span>
          )}
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleResetMcqs}
              className="font-body text-label-md text-light-primary hover:underline cursor-pointer no-print"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-gutter-md">
        {exercises.map((item, idx) => {
          const difficultyColor =
            item.difficulty === 'Easy'
              ? 'text-success'
              : item.difficulty === 'Medium'
                ? 'text-light-secondary'
                : 'text-light-primary';

          if (item.type === 'mcq') {
            const chosen = selectedAnswers[item.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === item.correctIndex;

            return (
              <div
                key={item.id}
                className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className={`font-mono text-mono-md ${difficultyColor}`}>
                    Q{idx + 1} • MCQ • {item.difficulty.toUpperCase()}
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {item.marks}
                  </span>
                </div>

                <p className="font-body text-title-md text-light-on-surface">{item.question}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                  {item.options.map((opt, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const isThisSelected = chosen === optIdx;
                    const isThisCorrect = item.correctIndex === optIdx;

                    let optionStyle =
                      'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-light-primary';
                    if (isAnswered) {
                      if (isThisCorrect) {
                        optionStyle =
                          'bg-light-surface-container-lowest border-success text-success font-semibold';
                      } else if (isThisSelected && !isThisCorrect) {
                        optionStyle =
                          'bg-light-error-container/40 border-light-error text-light-error';
                      } else {
                        optionStyle =
                          'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant opacity-75';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(item.id, optIdx)}
                        aria-pressed={isThisSelected}
                        className={`text-left px-gutter-md py-2.5 rounded border transition-colors duration-state-change ease-state-change flex items-center gap-gutter-sm cursor-pointer ${optionStyle}`}
                      >
                        <span className="font-mono text-mono-md shrink-0">({letter})</span>
                        <span className="font-body text-body-md">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`p-gutter-sm rounded border bg-light-surface-container-lowest font-body text-body-sm ${
                      isCorrect ? 'border-success text-success' : 'border-light-error text-light-on-surface'
                    }`}
                  >
                    <strong className={isCorrect ? 'text-success' : 'text-light-error'}>
                      {isCorrect ? 'Correct! ' : 'Not quite — '}
                    </strong>
                    <span className="text-light-on-surface">{item.explanation}</span>
                  </div>
                )}
              </div>
            );
          }

          // Subjective Practice Problem
          const hintOpen = !!revealedHints[item.id];
          const solOpen = !!revealedSolutions[item.id];

          return (
            <div
              key={item.id}
              className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className={`font-mono text-mono-md ${difficultyColor}`}>
                  Q{idx + 1} • PRACTICE • {item.difficulty.toUpperCase()}
                </span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  {item.marks}
                </span>
              </div>

              <p className="font-body text-title-md text-light-on-surface">{item.question}</p>

              <div className="flex flex-wrap items-center gap-gutter-xs no-print">
                <button
                  type="button"
                  onClick={() =>
                    setRevealedHints((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary hover:bg-light-surface-container font-body text-label-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    lightbulb
                  </span>
                  <span>{hintOpen ? 'Hide Hint' : 'Show Hint'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setRevealedSolutions((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-container font-body text-label-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    visibility
                  </span>
                  <span>{solOpen ? 'Hide Solution' : 'Show Solution'}</span>
                </button>
              </div>

              {hintOpen && (
                <p className="p-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm text-light-secondary">
                  <strong>Hint:</strong> {item.hint}
                </p>
              )}

              {solOpen && (
                <div className="p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface flex flex-col gap-gutter-xs">
                  {item.steps.map((step, sIdx) => (
                    <span key={sIdx}>{step}</span>
                  ))}
                  <span className="text-light-primary font-semibold">Answer: {item.answer}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
