'use client';

import Giscus from '@giscus/react';
import { useTheme } from 'next-themes';
import type { Locale } from '@/lib/i18n';

interface CommentsProps {
  locale: Locale;
}

const localeMap = {
  en: 'en',
  ko: 'ko',
  ja: 'ja',
} as const;

export function Comments({ locale }: CommentsProps) {
  const { theme } = useTheme();

  return (
    <div className="mt-12 pt-8 border-t border-border">
      <Giscus
        id="comments"
        repo={(process.env.NEXT_PUBLIC_GISCUS_REPO || "username/blog") as `${string}/${string}`}
        repoId={process.env.NEXT_PUBLIC_GISCUS_REPO_ID || ""}
        category={process.env.NEXT_PUBLIC_GISCUS_CATEGORY || "Announcements"}
        categoryId={process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || ""}
        mapping="pathname"
        term=""
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={theme === 'dark' ? 'dark' : 'light'}
        lang={localeMap[locale]}
        loading="lazy"
      />
    </div>
  );
}