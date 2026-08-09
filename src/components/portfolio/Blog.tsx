import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/portfolio";
import { accentBg } from "./accents";
import { Section } from "./Section";
import { cn } from "@/lib/utils";

export function Blog() {
  return (
    <Section
      id="blog"
      title="Blog / Learning"
      pill="grape"
      bg="mint"
      subtitle="Notes from what I'm building and learning. Edit these cards in src/data/portfolio.ts."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.title}
            className="brut brut-hover flex flex-col overflow-hidden rounded-3xl bg-card"
          >
            <div className={cn("h-3 w-full", accentBg[post.accent])} />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="display-italic text-xl leading-tight">{post.title}</h3>
              <p className="mt-3 flex-1 text-sm font-medium leading-relaxed">
                {post.excerpt}
              </p>
              <a
                href={post.url}
                className="brut-sm brut-press mt-6 flex items-center justify-center gap-2 rounded-full bg-lemon px-4 py-2.5 text-xs font-extrabold uppercase"
              >
                Read More <ArrowRight size={15} strokeWidth={3} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
