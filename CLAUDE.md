# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Turbopack (http://localhost:3000)
- `npm run build` - Build production version
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality checks

## Key Dependencies

- **Content**: `@next/mdx`, `next-mdx-remote`, `gray-matter`, `remark-*`, `rehype-*` plugins for markdown processing
- **UI/Styling**: `tailwindcss`, `@tailwindcss/typography`, `next-themes`, `lucide-react`, `clsx`
- **i18n/Utils**: `date-fns` for date formatting, `reading-time` for post metadata
- **Features**: `@giscus/react` for comments, `katex` for math, `feed` and `rss` for RSS generation
- **Build Tools**: `@vercel/og` for dynamic Open Graph image generation

## Tech Stack & Architecture

- **Framework**: Next.js 15.4.6 with App Router
- **Styling**: Tailwind CSS v4 with PostCSS
- **TypeScript**: Full TypeScript setup with strict mode
- **Fonts**: Geist Sans & Geist Mono from Google Fonts
- **Linting**: ESLint with Next.js and TypeScript configs

## Project Structure

- `/src/app/` - Next.js App Router pages and layouts
  - `[locale]/` - Internationalized routes (en, ko, ja)
  - `api/` - API routes for posts, OG image generation
- `/src/components/` - Reusable UI components (Navigation, PostList, Comments, etc.)
- `/src/lib/` - Utility functions and shared logic (posts parsing, i18n, types)
- `/posts/` - MDX blog post files organized by language
- `/public/` - Static assets and icons
- Path alias: `@/*` maps to `./src/*`

## Architecture Overview

- **Internationalization**: URL-based i18n with `[locale]` dynamic segments (/en, /ko, /ja)
- **Content Management**: MDX files with frontmatter for posts, parsed using gray-matter and next-mdx-remote
- **Styling System**: CSS custom properties for theme colors, Tailwind for utility classes
- **MDX Processing**: Unified pipeline with remark (markdown) and rehype (HTML) plugins for math, code highlighting, and auto-linking

## Key Configuration Files

- `next.config.ts` - Next.js configuration with MDX support, includes remark/rehype plugins for math (KaTeX), syntax highlighting, and auto-linking headings
- `tsconfig.json` - TypeScript with strict mode, ES2017 target
- `eslint.config.mjs` - ESLint with Next.js core web vitals
- `tailwind.config.js` - Tailwind CSS v4 with custom color system using CSS variables, typography plugin configured for prose styling

## FEATURE:

이 프로젝트는 개발 블로그를 만들기 위함입니다. 다음과 같은 기능을 제공합니다.

- 모드 설정 : dark/light 모드를 설정할 수 있음
- 언어 설정 : 영어, 한국어, 일본어 순서대로, 더 언어를 확장할 수도 있음
- 포스팅이나 자기소개 페이지에서 보여줄 글은 .mdx 파일로 만들 수 있음, (ex. /posts/ko.mdx, /posts/ja.mdx)
- 검색: 제목/요약/태그 기반 클라이언트 검색(/search), 하이라이트 표시
- 태그 & 카테고리: 태그 페이지(/tags/[tag]), 카테고리 페이지(/category/[name])
- 페이징 & 정렬: 최신순 기본, 페이지네이션(페이지당 N개)
- 관련 글: 태그/카테고리 유사도 기반 하단 3개 추천
- RSS/Atom/JSON Feed: /feed.xml, /feed.json
- 사이트맵/로봇: /sitemap.xml, robots.txt 자동 생성
- OG 이미지 자동화: 포스트별 Open Graph 이미지 생성(제목/날짜/태그 포함)
- 코드블록 UX: 복사 버튼, 행번호, 언어 뱃지, 긴 줄 래핑 토글
- 수학/다이어그램: KaTeX, Mermaid 지원
- 댓글: Giscus을 사용하여 깃허브 로그인 기반 댓글 기능, API Key 등은 환경 변수로 분리, i18n 대응

i18n 보강

- URL 전략: /en/..., /ko/..., /ja/... 프리픽스 경로
- 언어별 메타: hreflang 자동 삽입, 로캘 별 날짜/숫자 포맷
- 번역 키 관리: 공통 UI는 i18n/\*.json, 포스트는 언어별 mdx 파일 혹은 translations 필드로 연결
- 언어 토글 동작: 현재 글의 다른 언어 버전이 없으면 비활성화 표시

## Rules

### .mdx file

먼저, 포스팅에 관련된 .mdx 파일을 작성하는 경우 다음과 같은 포맷을 기본으로 합니다.

```
---
title: "[2025년 상반기] 그는 나에게로 와서 꽃이 되었다"
slug: 2025-first-half           # 선택, 없으면 파일명 기반
date: 2025-07-01
updated: 2025-07-08             # 선택
desc: 나의 대학생활은 어떠했는가
thumbnail: /posts/2025_first_half/thumbnail.jpeg
category: diary                 # 또는 devops/frontend 등
tags: [life, campus]            # 배열
lang: ko                        # en | ko | ja
draft: false
readingTime: 6                  # 분 단위(자동 계산 가능)
canonical: https://example.com/ko/posts/2025-first-half
---
```

- 목록 카드/OG/SEO는 여기서 모두 파생: 썸네일·요약·태그·읽기 시간·업데이트 표시.

### GNB(Global Navigation Bar)

- 좌측: 카테고리 드롭다운(모바일은 시트/드로어), 현재 경로 하이라이트
- 중앙: 언어 토글(현재 문서의 다른 언어가 없으면 dim 처리 + 툴팁)
- 우측: 다크/라이트 토글, LinkedIn/GitHub, 검색 아이콘 추가 권장
- 스크롤 반응: 스크롤 시 높이 축소 & 블러 백그라운드(가독성↑)

### Post Page

- TOC 규칙: h2/h3만, 데스크탑 sticky(최소 폭 ≥1280px), 모바일은 상단 아코디언
- 이미지: 캡션/라이트박스, alt 필수
- Callout 블록: Info/Warning/Note 컴포넌트
- 네비게이션: 이전/다음 글, 상단으로 가기 버튼
- 접근성: 포커스 링, 스킵 링크(Skip to content), 대비 WCAG AA

### Introduce Page

- 프로필: 이름/핸들/짧은 소개/소셜 링크
- 경력: 회사, 직무, 기간, 요약, 핵심 성과 bullet(수치 포함)
- 학력·자격증·수상: 발급기관/연도
- 프로젝트: 링크/역할/스택/핵심 기여
- 봉사·단체: 역할/기간/임팩트

## Design

이 프로젝트의 디자인은 **Vercel 블로그**의 미니멀리즘과 **X.com**과 같은 최신 트렌디 웹 서비스의 감각적인 인터페이스를 레퍼런스로 합니다.  
전체적인 톤은 **미국 스타트업에서 흔히 볼 수 있는 여백 중심, 가독성 높은 디자인**을 지향합니다.

### 핵심 원칙

- **Minimal & Modern**: 불필요한 장식은 배제하고, 여백과 명확한 대비로 정보 계층을 드러냄
- **Dark-first**: 다크 모드를 기본으로, 라이트 모드는 대체 옵션
- **Focus on Readability**: 본문은 `text-[18px]`, `leading-8`, 본문 폭은 `max-w-[740px]`
- **Playful Accent**: 주요 인터랙션에는 subtle한 애니메이션(150–200ms), 포인트 컬러는 블루 계열(#3B82F6)

### 레이아웃 & 컴포넌트

- **Global Navigation Bar**
  - 투명 + `backdrop-blur` 처리
  - 스크롤 시 높이 축소 & shadow 적용
  - 다크/라이트 토글, 소셜 아이콘, 언어 드롭다운 포함
- **Post List**
  - 카드형 UI (`rounded-2xl`, `bg-white/5`), hover 시 `bg-white/10`
  - 이미지 썸네일 + 제목 + 요약 + 태그 표시
- **Post Page**
  - 본문 좌측: 본문 영역(740px), 본문 우측: TOC(데스크탑 ≥1280px)
  - 코드 블록: 다크 테마, 행번호, 복사 버튼, 언어 뱃지
  - Callout 컴포넌트(Info/Note/Warning)
- **Introduce Page**
  - 좌측: 프로필/소셜, 우측: 경력/학력/프로젝트 요약
  - LinkedIn 스타일을 간소화하여, 핵심 정보만 카드/타임라인 형태로 제공

### 톤 & 무드

- **여백 중심**: 섹션 간격은 `py-20`, 컴포넌트 간 간격은 `gap-8`
- **투명/블러 활용**: 다크 모드에서 `bg-white/5 + backdrop-blur-sm`
- **폰트**
  - 본문: Inter Regular
  - 헤딩: Inter SemiBold
  - 코드: JetBrains Mono
- **컬러 팔레트**
  - Primary: #3B82F6 (Accent Blue)
  - Background: #0F172A (Dark), #F9FAFB (Light)
  - Text: #E5E7EB (Light on Dark), #111827 (Dark on Light)

### 상호작용

- 버튼/카드 hover 시 scale(1.02) 및 subtle shadow
- 링크 hover 시 밑줄 애니메이션
- TOC 스크롤 스파이(현재 위치 강조)

### 접근성

- WCAG AA 명도 대비 준수
- 키보드 포커스 링 명확히 표시
- 이미지 `alt` 텍스트 필수
