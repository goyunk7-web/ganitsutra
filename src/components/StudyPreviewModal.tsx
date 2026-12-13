'use client';

import { useState, useEffect } from 'react';

export interface ModalPayload {
  title: string;
  eyebrow: string;
  summary: string;
  points: string[];
  pdfUrl?: string;
}

interface StudyPreviewModalProps {
  modal: ModalPayload | null;
  onClose: () => void;
}

export function StudyPreviewModal({ modal, onClose }: StudyPreviewModalProps) {
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    setToastVisible(false);
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal, onClose]);

  if (!modal) return null;

  function handleDownload() {
    if (!modal) return;
    if (modal.pdfUrl) {
      window.open(modal.pdfUrl, '_blank', 'noopener,noreferrer');
      setToastVisible(true);
      return;
    }

    // Generate a clean printable revision / paper summary sheet for instant Save-as-PDF
    const printWin = window.open('', '_blank', 'width=840,height=900');
    if (printWin) {
      const pointsHtml = modal.points
        .map((p) => `<li style="margin-bottom:8px;">${escapeHtml(p)}</li>`)
        .join('');
      printWin.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(modal.title)} — GanitSutra</title>
  <style>
    body { font-family: Georgia, serif; color: #241916; background: #fff; margin: 40px; line-height: 1.6; }
    .eyebrow { font-family: monospace; font-size: 12px; color: #36637E; letter-spacing: 0.08em; text-transform: uppercase; }
    h1 { font-size: 26px; margin: 8px 0 12px; color: #932C17; }
    p { font-size: 15px; color: #58423D; }
    .box { background: #FFF8F6; border: 1px solid #DFC0B9; border-radius: 8px; padding: 18px 22px; margin-top: 20px; }
    .footer { margin-top: 32px; font-size: 12px; color: #58423D; border-top: 1px solid #DFC0B9; padding-top: 12px; }
  </style>
</head>
<body>
  <div class="eyebrow">${escapeHtml(modal.eyebrow)} • GANITSUTRA</div>
  <h1>${escapeHtml(modal.title)}</h1>
  <p>${escapeHtml(modal.summary)}</p>
  <div class="box">
    <strong>Key Takeaways, Blueprint &amp; Formulas</strong>
    <ul>${pointsHtml}</ul>
  </div>
  <div class="footer">
    GanitSutra CBSE Maths (Class 6–12) • Curated by Shivam Barik (Sadiq Nagar, New Delhi – 110049 • +91 97174 63533)
  </div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`);
      printWin.document.close();
    }
    setToastVisible(true);
  }

  return (
    <div
      id="preview-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="w-full max-w-2xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-start justify-between gap-gutter-md pb-gutter-sm border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <span id="modal-eyebrow" className="font-mono text-mono-md text-light-secondary">
              {modal.eyebrow}
            </span>
            <h3 id="modal-title" className="font-headline text-headline-md text-light-on-surface">
              {modal.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            aria-label="Close preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p id="modal-summary" className="font-body text-body-md text-light-on-surface-variant">
          {modal.summary}
        </p>

        <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
          <span className="font-body text-label-md text-light-on-surface">
            Key Takeaways &amp; Formulas
          </span>
          <ul
            id="modal-points"
            className="flex flex-col gap-gutter-xs list-disc pl-gutter-lg font-body text-body-md text-light-on-surface"
          >
            {modal.points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm">
          {toastVisible ? (
            <span id="modal-toast" className="font-body text-body-sm text-success">
              PDF ready — opened in print/study viewer.
            </span>
          ) : (
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Free &amp; open-access • No sign-in required
            </span>
          )}
          <div className="flex items-center gap-gutter-sm ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-body text-label-md cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-body text-label-md cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
