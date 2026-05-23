import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import FadeUp from "@/components/FadeUp";
// import Image from "next/image"; // Uncomment when adding real avatar photo

const skills = [
  "SQL", "Python", "R",
  "A/B Testing", "KPI Analysis", "Retention Analysis",
  "Hypothesis Testing", "Regression", "EDA",
  "Tableau", "Excel",
  "Data Cleaning", "Feature Engineering", "Dashboard Development",
];

const education = [
  {
    school: {
      en: "University of California, Santa Barbara",
      zh: "加州大学圣塔芭芭拉分校",
    },
    degree: {
      en: "B.S. in Applied Mathematics & Statistical Science",
      zh: "应用数学（主修）+ 统计科学（辅修）本科",
    },
    gpa: "GPA 3.6 / 4.0",
    period: { en: "Sep 2024 – Expected Jun 2026", zh: "2024.09 – 2026.06（预计）" },
  },
  {
    school: {
      en: "San Jose State University",
      zh: "圣何塞州立大学",
    },
    degree: {
      en: "B.S. in Software Engineering",
      zh: "软件工程 本科",
    },
    gpa: "GPA 3.7 / 4.0",
    period: { en: "Aug 2022 – May 2024", zh: "2022.08 – 2024.05" },
  },
];

export default function AboutPage() {
  const t = useTranslations("about");
  const locale = useLocale() as "en" | "zh";

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-3xl mx-auto">
      {/* Avatar + Bio */}
      <FadeUp>
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-12">
          {/* Avatar — replace /avatar.jpg with your actual photo */}
          <div className="shrink-0 w-32 h-32 rounded-full overflow-hidden border-2 border-[var(--accent)]/40 bg-[var(--surface)] flex items-center justify-center">
            {/* Uncomment below and add /public/avatar.jpg to use a real photo:
            <Image src="/avatar.jpg" alt="Hongzhuo Zeng" width={128} height={128} className="object-cover w-full h-full" />
            */}
            <span className="text-3xl font-bold text-[var(--accent)] select-none">HZ</span>
          </div>

          <div>
            <h1 className="text-4xl font-bold mb-4">
              <span className="text-[var(--accent)]">/</span> {t("title")}
            </h1>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              {t("bio")}
            </p>
          </div>
        </div>
      </FadeUp>

      {/* Skills */}
      <FadeUp delay={100}>
        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-4 text-[var(--text-primary)]">
            {t("skills_title")}
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full text-sm border border-[var(--accent)]/30 text-[var(--accent)] bg-[var(--accent)]/5"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </FadeUp>

      {/* Education */}
      <FadeUp delay={200}>
        <section>
          <h2 className="text-xl font-semibold mb-4 text-[var(--text-primary)]">
            {t("education_title")}
          </h2>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-white/10 bg-[var(--surface)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">
                      {edu.school[locale]}
                    </div>
                    <div className="text-[var(--accent)] text-sm mt-1">
                      {edu.degree[locale]}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[var(--text-secondary)] text-sm">
                      {edu.period[locale]}
                    </div>
                    <div className="text-[var(--text-secondary)] text-xs mt-1">
                      {edu.gpa}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </FadeUp>
    </div>
  );
}
