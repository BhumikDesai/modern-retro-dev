import { ArrowRight, Clock3 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { blogPosts } from "@/data/portfolio";
import { accentBg } from "./accents";
import { Section } from "./Section";
import { cn } from "@/lib/utils";

export function Blog() {
  const [selectedPost, setSelectedPost] = useState<(typeof blogPosts)[number] | null>(null);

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
              <p className="mt-5 flex items-center gap-2 font-mono text-xs font-bold uppercase text-muted-foreground">
                <Clock3 aria-hidden="true" size={14} />
                {post.readingTime} min read
              </p>
              <Button
                type="button"
                onClick={() => setSelectedPost(post)}
                className="brut-sm brut-press mt-4 w-full rounded-full bg-lemon px-4 py-2.5 text-xs font-extrabold uppercase text-foreground"
              >
                Read article <ArrowRight size={15} strokeWidth={3} />
              </Button>
            </div>
          </article>
        ))}
      </div>

      <Dialog
        open={selectedPost !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedPost(null);
        }}
      >
        <DialogContent className="brut-lg max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-3xl bg-card p-0 text-card-foreground">
          {selectedPost ? (
            <article>
              <div className={cn("h-3 w-full", accentBg[selectedPost.accent])} />
              <div className="p-5 sm:p-8">
                <header className="pr-8">
                  <p className="font-mono text-xs font-bold uppercase text-muted-foreground">
                    Reading note <span aria-hidden="true">/</span> {selectedPost.readingTime} min
                  </p>
                  <DialogHeader className="mt-4 text-left">
                    <DialogTitle className="display-italic text-2xl leading-tight sm:text-4xl">
                      {selectedPost.title}
                    </DialogTitle>
                    <DialogDescription className="mt-3 text-sm leading-relaxed sm:text-base">
                      {selectedPost.excerpt}
                    </DialogDescription>
                  </DialogHeader>
                </header>

                <div className="mt-8 space-y-7">
                  {selectedPost.sections.map((section, index) => (
                    <section
                      key={section.heading}
                      className="border-t-2 border-border/70 pt-5"
                    >
                      <p className="font-mono text-xs font-bold uppercase text-muted-foreground">
                        {String(index + 1).padStart(2, "0")} / Learning note
                      </p>
                      <h3 className="display-italic mt-2 text-xl sm:text-2xl">
                        {section.heading}
                      </h3>
                      <div className="mt-3 space-y-3">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph} className="text-sm font-medium leading-7 sm:text-base">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </article>
          ) : null}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
