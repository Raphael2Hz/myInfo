import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import FadeUp from "@/components/FadeUp";
import Typewriter from "@/components/Typewriter";

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <FadeUp className="text-center">
        <p className="text-[var(--text-secondary)] text-lg mb-2 tracking-widest uppercase">
          {t("greeting")}
        </p>
        <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
          <span className="text-[var(--accent)]">{t("name")}</span>
        </h1>
        <p className="text-[var(--text-secondary)] text-xl md:text-2xl mb-12">
          <Typewriter text={t("tagline")} speed={55} delay={600} />
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/about"
            className="px-8 py-3 rounded-full border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)] transition-all duration-300 font-medium"
          >
            {t("cta_about")}
          </Link>
          <Link
            href="/projects"
            className="px-8 py-3 rounded-full bg-[var(--accent)] text-[var(--bg)] hover:opacity-90 transition-all duration-300 font-medium"
          >
            {t("cta_projects")}
          </Link>
        </div>
      </FadeUp>
    </section>
  );
}
