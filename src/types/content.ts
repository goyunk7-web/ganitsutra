export type ClassId = '6' | '7' | '8' | '9' | '10' | '11' | '12';

export interface ConceptRuleBox {
  title: string;
  tone: 'success' | 'error' | 'secondary';
  items: string[];
}

export interface FormulaTable {
  headers: string[];
  rows: string[][];
}

export interface WorkedExample {
  id: string;
  tag: string;
  marks: string;
  question: string;
  steps: string[];
  answer: string;
  defaultOpen?: boolean;
}

export interface BoardPyqItem {
  id: string;
  yearTag: string;
  marks: string;
  question: string;
  hint: string;
  steps?: string[];
  answer?: string;
}

export interface PracticeMcq {
  id: string;
  type: 'mcq';
  difficulty: 'Easy' | 'Medium' | 'Board Level';
  marks: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PracticeSubjective {
  id: string;
  type: 'subjective';
  difficulty: 'Easy' | 'Medium' | 'Board Level';
  marks: string;
  question: string;
  hint: string;
  steps: string[];
  answer: string;
}

export type PracticeQuestion = PracticeMcq | PracticeSubjective;

export interface ChapterData {
  slug: string;
  code: string;
  unit: string;
  marks: string;
  title: string;
  desc: string;
  pages: string;
  pdfUrl?: string;
  points: string[];
  quickFormulas: string[];
  conceptSection: {
    heading: string;
    badge: string;
    intro: string;
    boxes: ConceptRuleBox[];
  };
  formulaSection: {
    heading: string;
    badge: string;
    calloutTitle: string;
    calloutFormula: string;
    calloutNote: string;
    table: FormulaTable;
  };
  workedExamples: WorkedExample[];
  boardPyqs: BoardPyqItem[];
  practiceExercises: PracticeQuestion[];
}

export interface PaperResource {
  id: string;
  code: string;
  unit: string;
  marks: string;
  title: string;
  desc: string;
  pages: string;
  pdfUrl?: string;
  points: string[];
}

export interface ClassContent {
  classId: ClassId;
  badge: string;
  isBoard: boolean;
  subtitle: string;
  formulaSheet: {
    title: string;
    eyebrow: string;
    summary: string;
    points: string[];
  };
  notes: ChapterData[];
  pyqs: PaperResource[];
  models: PaperResource[];
}

export interface SiteConfig {
  brand: {
    name: string;
    subtitle: string;
    syllabusTag: string;
    footerTagline: string;
  };
  teacher: {
    name: string;
    badge: string;
    qualification: string;
    shortBio: string;
    location: string;
    locationShort: string;
    bio: string;
    tuitionDescription: string;
    phoneDisplay: string;
    phoneDigits: string;
    telHref: string;
    whatsappNumber: string;
    photoPath: string;
  };
  _beforeLaunchNote?: string;
  sampleMetrics: Array<{
    isSample: boolean;
    value: string;
    label: string;
    accent: 'primary' | 'secondary' | 'tertiary';
  }>;
  sampleTestimonials: Array<{
    isSample: boolean;
    quote: string;
    author: string;
  }>;
}
