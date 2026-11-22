import { useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Terminal,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { isConfiguredLink, links, profile, projects, skills } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const commands = [
  { id: "profile", label: "PROFILE", Icon: UserRound },
  { id: "stack", label: "STACK", Icon: Code2 },
  { id: "projects", label: "BUILDS", Icon: Terminal },
  { id: "contact", label: "CONNECT", Icon: Mail },
] as const;

type BoardView = (typeof commands)[number]["id"];

const viewTitles: Record<BoardView, string> = {
  profile: "Operator profile",
  stack: "Tools on the bench",
  projects: "Selected builds",
  contact: "Open a connection",
};

const socialProfiles = [
  { label: "GitHub", href: links.github, Icon: Github },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin },
  { label: "Instagram", href: links.instagram, Icon: Instagram },
  { label: "LeetCode", href: links.leetcode, Icon: Code2 },
].filter(({ href }) => isConfiguredLink(href));

const contactProfiles = [
  ...socialProfiles,
  { label: "Email", href: `mailto:${links.email}`, Icon: Mail },
].filter(({ href }) => isConfiguredLink(href));

function BoardOutput({ view }: { view: BoardView }) {
  if (view === "profile") {
    return (
      <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(11rem,0.55fr)]">
        <p className="max-w-2xl text-sm leading-relaxed text-terminal-foreground/85 sm:text-base">
          {profile.intro}
        </p>
        <dl className="grid content-start gap-3 font-mono text-xs">
          <div>
            <dt className="uppercase text-terminal-foreground/55">Focus</dt>
            <dd className="mt-1 text-terminal-foreground">{profile.secondaryTagline}</dd>
          </div>
          <div>
            <dt className="uppercase text-terminal-foreground/55">Base</dt>
            <dd className="mt-1 text-terminal-foreground">{profile.location}</dd>
          </div>
        </dl>
      </div>
    );
  }

  if (view === "stack") {
    return (
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {skills.map((group) => (
          <li key={group.title} className="border-b border-terminal-foreground/20 py-3">
            <h4 className="font-mono text-xs font-bold uppercase text-terminal-foreground">
              {group.title}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-terminal-foreground/70">
              {group.items.join(" / ")}
            </p>
          </li>
        ))}
      </ul>
    );
  }

  if (view === "projects") {
    return (
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.name} className="border-b border-terminal-foreground/20 py-3">
            <p className="font-mono text-[10px] text-terminal-foreground/55">
              BUILD_{String(index + 1).padStart(2, "0")} / {project.category}
            </p>
            <h4 className="mt-1 font-bold text-terminal-foreground">{project.name}</h4>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div>
      <p className="max-w-xl text-sm leading-relaxed text-terminal-foreground/85 sm:text-base">
        {profile.availability}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {contactProfiles.map(({ label, href, Icon }) => (
          <li key={label}>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="rounded-full border-terminal-foreground/40 bg-terminal text-terminal-foreground hover:bg-terminal-foreground/10 hover:text-terminal-foreground"
            >
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
              >
                <Icon aria-hidden="true" />
                {label}
                {href.startsWith("mailto:") ? null : <ArrowUpRight aria-hidden="true" />}
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BuildBoard() {
  const [activeView, setActiveView] = useState<BoardView>("profile");
  const stats = [
    { label: "Projects", value: String(projects.length).padStart(2, "0") },
    { label: "Skill groups", value: String(skills.length).padStart(2, "0") },
    { label: "Public profiles", value: String(socialProfiles.length).padStart(2, "0") },
  ];

  return (
    <section id="build-board" className="mx-auto w-full max-w-7xl">
      <div className="board-grid brut-lg overflow-hidden rounded-4xl bg-terminal p-5 text-terminal-foreground sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-start justify-between gap-5 border-b border-terminal-foreground/30 pb-6">
          <div>
            <p className="font-mono text-xs font-bold uppercase text-terminal-foreground/65">
              Interactive portfolio index / 01
            </p>
            <h2 className="display-italic mt-3 text-3xl uppercase sm:text-4xl">
              Build board
            </h2>
          </div>
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase">
            <span className="board-signal h-2.5 w-2.5 rounded-full bg-mint" aria-hidden="true" />
            {profile.status}
          </p>
        </div>

        <div className="grid gap-8 pt-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(13rem,0.65fr)] lg:gap-10">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-xs text-terminal-foreground/65">
              <Terminal size={16} aria-hidden="true" />
              <span>bhumik@portfolio</span>
              <span className="text-terminal-foreground/40">/</span>
              <span>{activeView}</span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Build board views">
              {commands.map(({ id, label, Icon }) => (
                <Button
                  key={id}
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-pressed={activeView === id}
                  onClick={() => setActiveView(id)}
                  className={cn(
                    "rounded-full border-terminal-foreground/35 bg-terminal px-3 font-mono text-[10px] font-bold tracking-normal text-terminal-foreground hover:bg-terminal-foreground/10 hover:text-terminal-foreground",
                    activeView === id &&
                      "border-mint bg-mint text-ink hover:bg-mint/90 hover:text-ink",
                  )}
                >
                  <Icon aria-hidden="true" />
                  {label}
                </Button>
              ))}
            </div>

            <div className="mt-6 border-y border-terminal-foreground/30 py-5">
              <p className="font-mono text-[11px] text-terminal-foreground/55">
                $ portfolio --view {activeView}
              </p>
              <h3 className="display-italic mt-2 text-2xl sm:text-3xl">
                {viewTitles[activeView]}
              </h3>
              <div
                key={activeView}
                className="board-output-enter mt-5 min-h-60"
                aria-live="polite"
              >
                <BoardOutput view={activeView} />
              </div>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase text-terminal-foreground/55">
              End of index <span aria-hidden="true">—</span> next build loading soon
            </p>
          </div>

          <aside className="border-t border-terminal-foreground/30 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-mono text-xs font-bold uppercase text-terminal-foreground/65">
              Portfolio signal
            </p>
            <dl className="mt-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-4 border-b border-terminal-foreground/20 py-4"
                >
                  <dt className="text-sm text-terminal-foreground/70">{stat.label}</dt>
                  <dd className="font-mono text-3xl font-bold text-terminal-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-terminal-foreground/75">
              A live index of the work, tools and ways to reach Bhumik.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}