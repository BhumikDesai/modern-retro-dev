import type { skills } from "@/data/portfolio";
import { accentBg } from "./accents";
import { cn } from "@/lib/utils";

type Skill = (typeof skills)[number];

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <article className="brut brut-hover rounded-3xl bg-card p-6">
      <h3
        className={cn(
          "brut-sm display-italic inline-block rounded-lg px-3 py-1 text-xl",
          accentBg[skill.accent],
        )}
      >
        {skill.title}
      </h3>
      <ul className="mt-5 flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <li
            key={item}
            className="brut-sm rounded-full bg-card px-3 py-1.5 text-sm font-bold transition-transform duration-150 hover:-translate-y-1"
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
