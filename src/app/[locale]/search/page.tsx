import { SearchPageContent } from '@/components/SearchPageContent';
import type { Locale } from '@/lib/i18n';

interface SearchPageProps {
  params: Promise<{ locale: Locale }>;
}

export default async function SearchPage({ params }: SearchPageProps) {
  const { locale } = await params;
  return <SearchPageContent locale={locale} />;
}