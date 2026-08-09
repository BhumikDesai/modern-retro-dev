import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      pill="mint"
      bg="lemon"
      subtitle="Full-stack products, IoT systems and AI experiments I've designed and shipped."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
