# GanitSutra — CBSE Maths Notes, PYQs & Model Papers (Class 6–12)

A fast, open-access CBSE Class 6–12 Mathematics learning hub built with **Next.js App Router** and **Tailwind CSS**, designed for zero-cost hosting on **Vercel's free Hobby tier** with no database or login wall required.

## Before Launch Checklist

1. **Review Sample Metrics & Testimonials (`content/config/site.json`)**
   - `sampleMetrics` (`180+` students mentored, `96%` scored 90+) and `sampleTestimonials` are clearly flagged with `"isSample": true` in `content/config/site.json`. Replace them with verified student metrics and parent testimonials before public launch.
2. **Teacher Details & Photo**
   - Teacher profile (`Shivam Barik`, `B.Sc. Graduate (2025)`, `Sadiq Nagar, New Delhi – 110049`, `+91 97174 63533`) is configured in `content/config/site.json`, with the portrait image at `public/images/shivam-barik.png`.
3. **Trial Class WhatsApp Routing**
   - Submitting the "Book a Home Tuition Trial" form formats the student's name, CBSE class, preferred mode, and phone number into a pre-filled `https://wa.me/919717463533?text=...` link.

## Adding Chapters, PYQs, Model Papers & PDFs

All study content lives in clean JSON files under `content/classes/`:

- `content/classes/class-6.json` through `content/classes/class-12.json`

To attach a downloadable PDF file to any chapter, PYQ, or model paper:
1. Place the PDF inside `public/pdfs/` (for example, `public/pdfs/class-10-quadratic-equations.pdf`).
2. Add `"pdfUrl": "/pdfs/class-10-quadratic-equations.pdf"` to that item in the corresponding `content/classes/class-*.json` file.
   - If `pdfUrl` is omitted, clicking **Download Notes PDF** / **Download PDF** opens a clean print-to-PDF study sheet automatically.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

## Deploying to Vercel (Free Hobby Tier)

Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel — no environment variables or databases are needed. All 44+ chapter reader pages are statically pre-rendered at build time.
