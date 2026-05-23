import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { experiences } from "@/data/experience";
import FadeUp from "@/components/FadeUp";

export default function ExperiencePage() {
  const t = useTranslations("experience");
  const locale = useLocale() as "en" | "zh";

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-3xl mx-auto">
      <FadeUp>
        <h1 className="text-4xl font-bold mb-10">
          <span className="text-[var(--accent)]">/</span> {t("title")}
        </h1>
      </FadeUp>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-[var(--accent)]/20" />

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <FadeUp key={exp.id} delay={i * 100}>
              <div className="relative pl-12">
                {/* Dot */}
                <div className="absolute left-[13px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg)]" />

                <div className="p-5 rounded-xl border border-white/10 bg-[var(--surface)] hover:border-[var(--accent)]/30 transition-colors duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] text-lg">
                        {exp.role[locale]}
                      </h3>
                      <p className="text-[var(--accent)] text-sm font-medium mt-0.5">
                        {exp.company[locale]}
                      </p>
                    </div>
                    <span className="text-[var(--text-secondary)] text-sm shrink-0">
                      {exp.period[locale]}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.description[locale].map((point, j) => (
                      <li key={j} className="flex gap-2 text-[var(--text-secondary)] text-sm leading-relaxed">
                        <span className="text-[var(--accent)] shrink-0 mt-0.5">›</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </div>
  );
}
