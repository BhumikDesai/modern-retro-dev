import { Sparkles } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { accentBg } from "./accents";
import { Section } from "./Section";
import { cn } from "@/lib/utils";

export function Achievements() {
  return (
    <Section
      id="achievements"
      title="Highlights"
      pill="sky"
      bg="paper"
      subtitle="A few things I'm proud of so far."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {achievements.map((a) => (
          <article
            key={a.title}
            className={cn(
              "brut brut-hover flex items-start gap-3 rounded-3xl p-5",
              accentBg[a.accent],
            )}
          >
            <span className="brut-sm grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-card">
              <Sparkles size={16} strokeWidth={2.5} />
            </span>
            <p className="text-sm font-extrabold leading-snug">{a.title}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
