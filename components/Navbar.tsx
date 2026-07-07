"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Menu, X, Sun, Moon, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { useLanguage } from "./LanguageProvider";
import { LanguageCode } from "../lib/dictionaries";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const currentTheme = mounted ? (resolvedTheme || theme) : "light";
  const { language, setLanguage, t } = useLanguage();
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const navLinks = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.about"), href: "/about" },
    { name: t("nav.contact"), href: "/contact" },
  ];

  const categories = [
    { key: "cat.desa", slug: "desa-wisata" },
    { key: "cat.exo", slug: "exowisata" },
    { key: "cat.budaya", slug: "wisata-budaya" },
    { key: "cat.kuliner", slug: "wisata-kuliner" },
    { key: "cat.all", slug: "all" },
  ] as const;

  const languages: { code: LanguageCode; label: string }[] = [
    { code: "id", label: "🇮🇩 Indonesia" },
    { code: "en", label: "🇬🇧 English" },
    { code: "zh", label: "🇨🇳 Mandarin" },
    { code: "ar", label: "🇸🇦 Arabic" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed w-full z-50 top-0 transition-colors duration-300 bg-background/70 backdrop-blur-md border-b border-border/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center">
              <img src="/LOGO%20NIRVANA.png" alt="Nirvana Logo" className="h-10 md:h-12 w-auto object-contain" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Home
            </Link>
            
            {/* Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsCategoryOpen(true)}
              onMouseLeave={() => setIsCategoryOpen(false)}
            >
              <button className="flex items-center text-foreground/80 hover:text-primary transition-colors font-medium py-2">
                {t("nav.category")} <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              <AnimatePresence>
                {isCategoryOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-2 w-48 rounded-2xl bg-card border border-border shadow-xl overflow-hidden"
                  >
                    <div className="py-2">
                      {categories.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/kategori/${category.slug}`}
                          className="block px-4 py-2 text-sm text-foreground/70 hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          {t(category.key)}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/about" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              {t("nav.about")}
            </Link>
            <Link href="/contact" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              {t("nav.contact")}
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            
            {/* Language Dropdown */}
            <div 
              className="relative hidden sm:block"
              onMouseEnter={() => setIsLangOpen(true)}
              onMouseLeave={() => setIsLangOpen(false)}
            >
              <button className="flex items-center p-2 rounded-full hover:bg-foreground/5 text-foreground/80 hover:text-primary transition-colors border border-transparent hover:border-border/50">
                <Globe className="w-5 h-5" />
              </button>
              
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-40 rounded-2xl bg-card border border-border shadow-xl overflow-hidden"
                  >
                    <div className="py-2">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => { setLanguage(lang.code); setIsLangOpen(false); }}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors ${language === lang.code ? 'text-primary bg-primary/10' : 'text-foreground/70 hover:bg-primary/5 hover:text-primary'}`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {mounted && (
              <button
                onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-foreground/5 text-foreground/80 hover:text-primary transition-colors border border-transparent hover:border-border/50 flex items-center justify-center"
                aria-label="Toggle Dark Mode"
              >
                {currentTheme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-foreground hover:text-primary p-2"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-b border-border"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-foreground/80 hover:bg-primary/10 hover:text-primary">
                {t("nav.home")}
              </Link>
              <div className="px-3 py-2">
                <div className="text-base font-medium text-foreground/80 mb-2">{t("nav.category")}</div>
                <div className="pl-4 space-y-1">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/kategori/${category.slug}`}
                      className="block px-3 py-2 rounded-md text-sm font-medium text-foreground/60 hover:bg-primary/10 hover:text-primary"
                    >
                      {t(category.key)}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-foreground/80 hover:bg-primary/10 hover:text-primary">
                {t("nav.about")}
              </Link>
              <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-foreground/80 hover:bg-primary/10 hover:text-primary">
                {t("nav.contact")}
              </Link>
              
              <div className="px-3 py-2">
                <div className="text-base font-medium text-foreground/80 mb-2">Language</div>
                <div className="pl-4 flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${language === lang.code ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent text-foreground/70 border-border hover:border-primary'}`}
                    >
                      {lang.code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
