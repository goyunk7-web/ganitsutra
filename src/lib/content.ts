import siteConfigJson from '@/content/config/site.json';
import class6 from '@/content/classes/class-6.json';
import class7 from '@/content/classes/class-7.json';
import class8 from '@/content/classes/class-8.json';
import class9 from '@/content/classes/class-9.json';
import class10 from '@/content/classes/class-10.json';
import class11 from '@/content/classes/class-11.json';
import class12 from '@/content/classes/class-12.json';
import type { ChapterData, ClassContent, ClassId, SiteConfig } from '@/types/content';

export const CLASS_IDS: ClassId[] = ['6', '7', '8', '9', '10', '11', '12'];

const CLASS_MAP: Record<ClassId, ClassContent> = {
  '6': class6 as ClassContent,
  '7': class7 as ClassContent,
  '8': class8 as ClassContent,
  '9': class9 as ClassContent,
  '10': class10 as ClassContent,
  '11': class11 as ClassContent,
  '12': class12 as ClassContent,
};

export function getSiteConfig(): SiteConfig {
  return siteConfigJson as SiteConfig;
}

export function getAllClasses(): ClassContent[] {
  return CLASS_IDS.map((id) => CLASS_MAP[id]);
}

export function getClassMap(): Record<ClassId, ClassContent> {
  return CLASS_MAP;
}

export function getClassContent(classId: string): ClassContent | null {
  if (classId in CLASS_MAP) {
    return CLASS_MAP[classId as ClassId];
  }
  return null;
}

export function getChapter(classId: string, slug: string): {
  classContent: ClassContent;
  chapter: ChapterData;
  prevChapter: ChapterData | null;
  nextChapter: ChapterData | null;
} | null {
  const classContent = getClassContent(classId);
  if (!classContent) return null;

  const idx = classContent.notes.findIndex((ch) => ch.slug === slug);
  if (idx === -1) return null;

  return {
    classContent,
    chapter: classContent.notes[idx],
    prevChapter: idx > 0 ? classContent.notes[idx - 1] : null,
    nextChapter: idx < classContent.notes.length - 1 ? classContent.notes[idx + 1] : null,
  };
}

export function getAllChapterParams(): Array<{ classId: string; slug: string }> {
  const params: Array<{ classId: string; slug: string }> = [];
  for (const classId of CLASS_IDS) {
    for (const chapter of CLASS_MAP[classId].notes) {
      params.push({ classId, slug: chapter.slug });
    }
  }
  return params;
}

export function getTotalChaptersCount(): number {
  return CLASS_IDS.reduce((sum, id) => sum + CLASS_MAP[id].notes.length, 0);
}
