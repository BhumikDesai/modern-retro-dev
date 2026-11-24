import { ArrowRight, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { isConfiguredLink } from "@/data/portfolio";
import type { projects } from "@/data/portfolio";
import { accentBg } from "./accents";
import { cn } from "@/lib/utils";

type Project = (typeof projects)[number];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="brut brut-hover flex flex-col overflow-hidden rounded-3xl bg-card">
      {project.previewImage ? (
        <img
          src={project.previewImage}
          alt={`${project.name} project preview`}
          loading="lazy"
          className="aspect-[16/10] w-full border-b-4 border-border object-cover"
        />
      ) : null}
      <div className={cn("h-4 w-full", accentBg[project.accent])} />
      <div className="flex flex-1 flex-col p-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <h3 className="display-italic text-2xl leading-tight">{project.name}</h3>
          <Button asChild size="icon" className="brut-sm h-10 w-10 shrink-0 rounded-xl">
            <Link
              to="/projects/$projectSlug"
              params={{ projectSlug: project.slug }}
              aria-label={`Open ${project.name} project details`}
            >
              <ArrowUpRight size={16} strokeWidth={3} />
            </Link>
          </Button>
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

        <div className="mt-6 grid gap-3">
          <Button asChild className="brut-sm rounded-full bg-mint text-xs font-extrabold uppercase text-foreground hover:bg-mint/90">
            <Link to="/projects/$projectSlug" params={{ projectSlug: project.slug }}>
              View project details <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          {isConfiguredLink(project.github) || isConfiguredLink(project.demo) ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              {isConfiguredLink(project.github) ? (
                <Button asChild variant="outline" className="brut-sm flex-1 rounded-full bg-card text-xs font-extrabold uppercase">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Github size={16} aria-hidden="true" /> GitHub
                  </a>
                </Button>
              ) : null}
              {isConfiguredLink(project.demo) ? (
                <Button asChild variant="outline" className="brut-sm flex-1 rounded-full bg-card text-xs font-extrabold uppercase">
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <ExternalLink size={16} aria-hidden="true" /> Live demo
                  </a>
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
