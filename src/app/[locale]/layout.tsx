import { ThemeProvider } from 'next-themes';
import { notFound } from 'next/navigation';
import { isValidLocale, type Locale } from "@/lib/i18n";
import { Navigation } from "@/components/Navigation";

export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'ko' },
    { locale: 'ja' },
  ];
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: localeParam } = await params;
  
  if (!isValidLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <Navigation locale={locale} />
      <main className="min-h-screen">
        {children}
      </main>
    </ThemeProvider>
  );
}