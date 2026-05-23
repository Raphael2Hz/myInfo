"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter, Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const toggleLocale = () => {
    const next = locale === "en" ? "zh" : "en";
    router.replace(pathname, { locale: next });
  };

  const navLinks = [
    { href: "/about" as const, label: t("about") },
    { href: "/experience" as const, label: t("experience") },
    { href: "/projects" as const, label: t("projects") },
    { href: "/hobbies" as const, label: t("hobbies") },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-[var(--bg)]/80 border-b border-white/5">
      <Link href="/" aria-label="Home" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <path d="M3 12L12 3l9 9" />
          <path d="M9 21V12h6v9" />
          <path d="M3 12v9h18v-9" />
        </svg>
      </Link>

      <div className="flex items-center gap-6">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-sm font-medium"
          >
            {label}
          </Link>
        ))}

        <button
          onClick={toggleLocale}
          className="ml-2 px-3 py-1 rounded-full border border-[var(--accent)]/50 text-[var(--accent)] text-xs font-medium hover:bg-[var(--accent)] hover:text-[var(--bg)] transition-all duration-200"
        >
          {locale === "en" ? "中文" : "EN"}
        </button>
      </div>
    </nav>
  );
}
