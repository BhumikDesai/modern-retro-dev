import { useState, type FormEvent } from "react";
import { ArrowRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { isConfiguredLink, links } from "@/data/portfolio";

const fields = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
  { name: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
] as const;

const socialLinks = [
  { label: "Email", href: `mailto:${links.email}`, Icon: Mail, color: "bg-card" },
  { label: "GitHub", href: links.github, Icon: Github, color: "bg-bubblegum" },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin, color: "bg-mint" },
  { label: "Instagram", href: links.instagram, Icon: Instagram, color: "bg-tangerine" },
].filter(({ href }) => isConfiguredLink(href));

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject") ?? "Portfolio enquiry"));
    const body = encodeURIComponent(
      `${data.get("message") ?? ""}\n\n— ${data.get("name") ?? ""} (${data.get("email") ?? ""})`,
    );
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="brut mx-auto w-full max-w-7xl rounded-4xl bg-lemon p-5 sm:p-8 lg:p-12"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
        <div>
          <h2 className="display-italic text-4xl leading-tight sm:text-5xl">
            Let&apos;s Build Something.
          </h2>
          <p className="mt-5 max-w-md text-base font-medium leading-relaxed sm:text-lg">
            Have an idea, internship opportunity, project or just want to connect? Feel free
            to reach out.
          </p>

          {socialLinks.length > 0 ? (
            <ul className="mt-8 grid gap-3">
              {socialLinks.map(({ label, href, Icon, color }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className={`social-link brut brut-hover flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-extrabold ${color}`}
                  >
                    <Icon size={18} strokeWidth={2.5} />
                    {label === "Email" ? links.email : label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="brut rounded-3xl bg-bubblegum p-5 sm:p-7">
          <div className="grid gap-4">
            {fields.map((f) => (
              <label key={f.name} className="block">
                <span className="font-mono text-xs font-bold uppercase">{f.label}</span>
                <input
                  required
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  className="brut-sm mt-2 w-full rounded-2xl bg-card px-4 py-3 text-sm font-semibold outline-none focus:ring-4 focus:ring-ring"
                />
              </label>
            ))}
            <label className="block">
              <span className="font-mono text-xs font-bold uppercase">Message</span>
              <textarea
                required
                name="message"
                rows={5}
                placeholder="Tell me about it..."
                className="brut-sm mt-2 w-full resize-none rounded-2xl bg-card px-4 py-3 text-sm font-semibold outline-none focus:ring-4 focus:ring-ring"
              />
            </label>
            <button
              type="submit"
              className="brut brut-press flex w-full items-center justify-center gap-2 rounded-full bg-mint px-5 py-3.5 text-sm font-extrabold uppercase"
            >
              Send Message <ArrowRight size={18} strokeWidth={3} />
            </button>
            {sent ? (
              <p className="brut-sm rounded-2xl bg-card px-4 py-3 text-center text-xs font-bold">
                Your mail app should be open — if not, email me directly at {links.email}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
