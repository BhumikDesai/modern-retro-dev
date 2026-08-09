import { ExternalLink, Github } from "lucide-react";
import type { projects } from "@/data/portfolio";
import { accentBg } from "./accents";
import { cn } from "@/lib/utils";

type Project = (typeof projects)[number];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="brut brut-hover flex flex-col overflow-hidden rounded-3xl bg-card">
      <div className={cn("h-4 w-full", accentBg[project.accent])} />
      <div className="flex flex-1 flex-col p-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <h3 className="display-italic text-2xl leading-tight">{project.name}</h3>
          <a
            href={project.demo}
            aria-label={`Open ${project.name} live demo`}
            target="_blank"
            rel="noreferrer"
            className="brut-sm brut-press grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"
          >
            <ExternalLink size={16} strokeWidth={3} />
          </a>
        </div>
        <p className="brut-sm mt-3 inline-block self-start rounded-full bg-bubblegum px-3 py-1 text-[11px] font-extrabold uppercase">
          {project.category}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="brut-sm rounded-full bg-card px-2.5 py-1 font-mono text-[11px] font-bold"
            >
              {t}
            </li>
          ))}
        </ul>

        <p className="mt-4 border-t-4 border-border pt-4 text-sm font-medium leading-relaxed">
          {project.description}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="brut-sm brut-press flex flex-1 items-center justify-center gap-2 rounded-full bg-card px-4 py-2.5 text-xs font-extrabold uppercase"
          >
            <Github size={16} strokeWidth={2.5} /> GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="brut-sm brut-press flex flex-1 items-center justify-center gap-2 rounded-full bg-mint px-4 py-2.5 text-xs font-extrabold uppercase"
          >
            <ExternalLink size={16} strokeWidth={2.5} /> Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}
