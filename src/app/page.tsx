import { HomeHubClient } from '@/components/HomeHubClient';
import { getClassMap, getSiteConfig, getTotalChaptersCount } from '@/lib/content';

export default function HomePage() {
  const site = getSiteConfig();
  const classMap = getClassMap();
  const totalChapters = getTotalChaptersCount();

  return <HomeHubClient site={site} classMap={classMap} totalChapters={totalChapters} />;
}
