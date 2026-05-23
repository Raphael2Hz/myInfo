import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import FadeUp from "@/components/FadeUp";
import { recentTracks } from "@/data/hobbies";

/* ── Icons ── */
const MusicIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
  </svg>
);
const GameIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <rect x="2" y="6" width="20" height="12" rx="3" />
    <path d="M6 12h4M8 10v4" />
    <circle cx="16" cy="11" r="1" fill="currentColor" stroke="none" />
    <circle cx="18" cy="13" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const BasketballIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <circle cx="12" cy="12" r="10" />
    <path d="M4.93 4.93c4.08 4.08 4.08 10.07 0 14.14" />
    <path d="M19.07 4.93c-4.08 4.08-4.08 10.07 0 14.14" />
    <line x1="2" y1="12" x2="22" y2="12" />
  </svg>
);
const FitnessIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <path d="M6.5 6.5h-2a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h2" />
    <path d="M17.5 6.5h2a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-2" />
    <path d="M6.5 9.5h11v5h-11z" />
    <line x1="3.5" y1="12" x2="6.5" y2="12" />
    <line x1="17.5" y1="12" x2="20.5" y2="12" />
  </svg>
);
const NoteIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
    <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
  </svg>
);

export default function HobbiesPage() {
  const t = useTranslations("hobbies");
  const locale = useLocale() as "en" | "zh";

  const hobbies = [
    {
      key: "gaming",
      icon: <GameIcon />,
      desc: {
        en: "Currently into RPGs and strategy games. Always up for a session of League or Valorant.",
        zh: "喜欢 RPG 和策略类游戏，也常打英雄联盟和 Valorant。",
      },
    },
    {
      key: "basketball",
      icon: <BasketballIcon />,
      desc: {
        en: "Pickup games whenever I can. Huge Lakers fan — win or lose.",
        zh: "有机会就打野球。湖人死忠粉，输赢都爱。",
      },
    },
    {
      key: "fitness",
      icon: <FitnessIcon />,
      desc: {
        en: "Gym is my reset button. Mostly weightlifting with some cardio.",
        zh: "健身房是我的解压方式，以力量训练为主搭配有氧。",
      },
    },
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-4xl mx-auto">
      <FadeUp>
        <h1 className="text-4xl font-bold mb-10">
          <span className="text-[var(--accent)]">/</span> {t("title")}
        </h1>
      </FadeUp>

      {/* ── Music (featured) ── */}
      <FadeUp delay={80}>
        <section className="mb-8 p-6 rounded-2xl border border-[var(--accent)]/30 bg-[var(--surface)]">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-[var(--accent)]"><MusicIcon /></span>
            <h2 className="text-2xl font-semibold">{t("music")}</h2>
          </div>
          <p className="text-[var(--text-secondary)] text-sm mb-6">
            {locale === "en"
              ? "Music is always on — studying, commuting, or just vibing."
              : "随时随地都在听歌——学习、通勤、发呆，全程 BGM。"}
          </p>

          {/* Recently listening */}
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-3">
              {locale === "en" ? "Recently listening" : "最近在听"}
            </p>
            <ul className="space-y-3">
              {recentTracks.map((track, i) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg)] border border-white/5 hover:border-[var(--accent)]/20 transition-colors">
                  {/* Vinyl placeholder */}
                  <div className="w-10 h-10 rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)] shrink-0">
                    <NoteIcon />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[var(--text-primary)] text-sm font-medium truncate">{track.title}</p>
                    <p className="text-[var(--text-secondary)] text-xs truncate">{track.artist}{track.album ? ` · ${track.album}` : ""}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[var(--text-secondary)]/50 mt-3 italic">
              {locale === "en" ? "* Update src/data/hobbies.ts to change this list" : "* 在 src/data/hobbies.ts 更新此列表"}
            </p>
          </div>
        </section>
      </FadeUp>

      {/* ── Other hobbies grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {hobbies.map(({ key, icon, desc }, i) => (
          <FadeUp key={key} delay={160 + i * 80}>
            <div className="h-full p-5 rounded-2xl border border-white/10 bg-[var(--surface)] hover:border-[var(--accent)]/30 transition-colors duration-300">
              <span className="text-[var(--accent)] mb-3 block">{icon}</span>
              <h3 className="font-semibold text-lg mb-2">{t(key as "gaming" | "basketball" | "fitness")}</h3>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{desc[locale]}</p>
            </div>
          </FadeUp>
        ))}
      </div>
    </div>
  );
}
