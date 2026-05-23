import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { projects } from "@/data/projects";
import FadeUp from "@/components/FadeUp";

export default function ProjectsPage() {
  const t = useTranslations("projects");
  const locale = useLocale() as "en" | "zh";

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-5xl mx-auto">
      <FadeUp>
        <h1 className="text-4xl font-bold mb-10">
          <span className="text-[var(--accent)]">/</span> {t("title")}
        </h1>
      </FadeUp>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <FadeUp key={project.id} delay={i * 120}>
            <div className="h-full p-6 rounded-xl border border-white/10 bg-[var(--surface)] hover:border-[var(--accent)]/40 transition-all duration-300 flex flex-col">
              {/* Period */}
              <p className="text-[var(--text-secondary)] text-xs mb-2">
                {project.period[locale]}
              </p>

              {/* Title */}
              <h3 className="font-semibold text-[var(--text-primary)] text-lg mb-1">
                {project.title[locale]}
              </h3>

              {/* Subtitle */}
              <p className="text-[var(--accent)] text-sm mb-3 italic">
                {project.subtitle[locale]}
              </p>

              {/* Description bullets */}
              <ul className="space-y-1.5 mb-4 flex-1">
                {project.description[locale].map((point, j) => (
                  <li key={j} className="text-[var(--text-secondary)] text-sm leading-relaxed flex gap-2">
                    <span className="text-[var(--accent)] shrink-0">›</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-xs border border-white/10 text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-4">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-[var(--accent)] hover:underline">
                    ↗ {t("github")}
                  </a>
                )}
                {project.tableau && (
                  <a href={project.tableau} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-[var(--accent)] hover:underline">
                    ↗ {t("tableau")}
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline">
                    ↗ {t("demo")}
                  </a>
                )}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </div>
  );
}
