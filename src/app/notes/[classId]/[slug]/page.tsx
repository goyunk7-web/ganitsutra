import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ChapterReaderClient } from '@/components/ChapterReaderClient';
import { getAllChapterParams, getChapter, getSiteConfig } from '@/lib/content';

interface ChapterPageProps {
  params: Promise<{ classId: string; slug: string }>;
}

export function generateStaticParams() {
  return getAllChapterParams();
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { classId, slug } = await params;
  const data = getChapter(classId, slug);
  if (!data) {
    return { title: 'Chapter Not Found | GanitSutra' };
  }
  return {
    title: `${data.chapter.title} — Class ${data.classContent.classId} CBSE Maths Notes | GanitSutra`,
    description: data.chapter.desc,
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { classId, slug } = await params;
  const data = getChapter(classId, slug);
  if (!data) {
    notFound();
  }

  const site = getSiteConfig();

  return (
    <ChapterReaderClient
      site={site}
      classContent={data.classContent}
      chapter={data.chapter}
      prevChapter={data.prevChapter}
      nextChapter={data.nextChapter}
    />
  );
}
