import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";
import { accentBg } from "./accents";
import { Section } from "./Section";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      pill="lemon"
      bg="mint"
      subtitle="Internships, club leadership and hands-on work that shaped how I build software."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {experience.map((job) => (
          <article
            key={job.role}
            className="brut brut-hover flex flex-col overflow-hidden rounded-3xl bg-card"
          >
            <div className={cn("h-3 w-full", accentBg[job.accent])} />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex min-w-0 items-start gap-3">
                <span className="brut-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lemon">
                  <Briefcase size={18} strokeWidth={2.5} />
                </span>
                <div className="min-w-0">
                  <h3 className="display-italic text-xl leading-tight">{job.role}</h3>
                  <p className="font-mono text-xs font-bold uppercase opacity-70">
                    {job.org}
                  </p>
                </div>
              </div>
              <p className="brut-sm mt-4 inline-block self-start rounded-full bg-secondary px-3 py-1 font-mono text-[11px] font-bold uppercase">
                {job.duration}
              </p>
              <p className="mt-4 text-sm font-medium leading-relaxed">{job.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2 border-t-4 border-border pt-4">
                {job.skills.map((s) => (
                  <li
                    key={s}
                    className="brut-sm rounded-full bg-card px-3 py-1 text-xs font-bold transition-transform hover:-translate-y-0.5"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
