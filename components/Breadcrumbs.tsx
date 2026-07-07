"use client";

import { ChevronRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface BreadcrumbsProps {
  categorySlug: string;
  categoryTitle: string;
  destinationName: string;
}

export default function Breadcrumbs({ categorySlug, categoryTitle, destinationName }: BreadcrumbsProps) {
  const { t } = useLanguage();

  return (
    <nav className="w-full pt-28 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center text-sm font-medium text-foreground/60 overflow-x-auto whitespace-nowrap">
      <a href="/" className="hover:text-primary transition-colors">{t("nav.home")}</a>
      <ChevronRight className="w-4 h-4 mx-2 text-foreground/30 flex-shrink-0" />
      <a href={`/kategori/${categorySlug}`} className="hover:text-primary transition-colors">
        {categoryTitle}
      </a>
      <ChevronRight className="w-4 h-4 mx-2 text-foreground/30 flex-shrink-0" />
      <span className="text-foreground">{destinationName}</span>
    </nav>
  );
}
