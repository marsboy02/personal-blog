"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import {
  Sun,
  Moon,
  Menu,
  ChevronDown,
  Github,
  Linkedin,
  Languages,
} from "lucide-react";
import { useState, useEffect } from "react";
import type { Locale } from "@/lib/i18n";

interface NavigationProps {
  locale: Locale;
}

const categories = [
  { name: "All", slug: "", isPage: false },
  { name: "Tech", slug: "tech", isPage: false },
  { name: "Retrospect", slug: "retrospect", isPage: false },
  { name: "About", slug: "about", isPage: true },
];

const languages = [
  { code: "en", name: "English" },
  { code: "ko", name: "한국어" },
  { code: "ja", name: "日本語" },
];

export function Navigation({ locale }: NavigationProps) {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        isLanguageDropdownOpen &&
        !(event.target as Element).closest(".language-dropdown")
      ) {
        setIsLanguageDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isLanguageDropdownOpen]);

  const currentPath = pathname.replace(`/${locale}`, "") || "/";
  const currentLanguage = languages.find((lang) => lang.code === locale);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="relative flex items-center h-16">
          {/* Left: Categories */}
          <div className="flex items-center space-x-8">
            <Link href={`/${locale}`} className="font-bold text-lg">
              Blog
            </Link>

            {/* Desktop Categories */}
            <div className="hidden md:flex space-x-6">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={
                    category.slug === ""
                      ? `/${locale}`
                      : category.isPage
                      ? `/${locale}/${category.slug}`
                      : `/${locale}/category/${category.slug}`
                  }
                  className={`text-sm transition-colors hover:text-primary ${
                    (category.slug === "" && currentPath === "/") ||
                    (category.isPage && currentPath === `/${category.slug}`) ||
                    currentPath.includes(`/category/${category.slug}`)
                      ? "text-primary font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={20} />
            </button>
          </div>

          {/* Center: Language Dropdown - Absolutely Centered */}
          <div className="absolute left-1/2 transform -translate-x-1/2 language-dropdown">
            <button
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              className="flex items-center space-x-2 px-4 py-2 text-sm rounded-lg border border-border bg-card transition-colors hover:bg-muted"
            >
              <Languages size={16} />
              <span>{currentLanguage?.name}</span>
              <ChevronDown
                size={16}
                className={`transition-transform ${
                  isLanguageDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isLanguageDropdownOpen && (
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 py-2 bg-card border border-border rounded-lg shadow-lg min-w-[140px] z-50">
                {languages.map((lang) => (
                  <Link
                    key={lang.code}
                    href={pathname.replace(`/${locale}`, `/${lang.code}`)}
                    onClick={() => setIsLanguageDropdownOpen(false)}
                    className={`flex items-center px-4 py-2 text-sm transition-colors hover:bg-muted ${
                      locale === lang.code
                        ? "text-primary font-medium"
                        : "text-muted-foreground"
                    }`}
                  >
                    <span>{lang.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right: Social links and Theme toggle */}
          <div className="ml-auto flex items-center space-x-4">
            <a
              href="https://github.com/marsboy02"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={20} />
            </a>

            <a
              href="https://linkedin.com/in/marsboy02"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={20} />
            </a>

            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={
                    category.slug === ""
                      ? `/${locale}`
                      : category.isPage
                      ? `/${locale}/${category.slug}`
                      : `/${locale}/category/${category.slug}`
                  }
                  className={`px-2 py-2 text-sm transition-colors hover:text-primary ${
                    (category.slug === "" && currentPath === "/") ||
                    (category.isPage && currentPath === `/${category.slug}`) ||
                    currentPath.includes(`/category/${category.slug}`)
                      ? "text-primary font-medium"
                      : "text-muted-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}

              {/* Mobile Language Selector */}
              <div className="pt-4 border-t border-border">
                <div className="px-2 py-1 text-xs text-muted-foreground font-medium">
                  Language
                </div>
                <div className="flex flex-col space-y-1">
                  {languages.map((lang) => (
                    <Link
                      key={lang.code}
                      href={pathname.replace(`/${locale}`, `/${lang.code}`)}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center px-2 py-2 text-sm rounded transition-colors hover:bg-muted ${
                        locale === lang.code
                          ? "text-primary font-medium bg-primary/10"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span>{lang.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
