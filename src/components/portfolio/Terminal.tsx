import { useEffect, useState } from "react";
import { terminalLines } from "@/data/portfolio";

type Rendered = { cmd: string; out: string; cmdDone: boolean; outDone: boolean };

const SPEED = 38;

/** Retro terminal with a command-line typing animation. */
export function TerminalCard() {
  const [text, setText] = useState<Rendered[]>([]);

  useEffect(() => {
    let cancelled = false;
    const script: { i: number; field: "cmd" | "out"; char: number }[] = [];
    terminalLines.forEach((_, i) => {
      script.push({ i, field: "cmd", char: 0 }, { i, field: "out", char: 0 });
    });

    const base: Rendered[] = terminalLines.map(() => ({
      cmd: "",
      out: "",
      cmdDone: false,
      outDone: false,
    }));
    setText(base);

    let step = 0;
    let char = 0;

    const tick = () => {
      if (cancelled || step >= script.length) return;
      const { i, field } = script[step]!;
      const full = terminalLines[i]![field];
      char += 1;
      setText((prev) => {
        const next = prev.map((r) => ({ ...r }));
        next[i]![field] = full.slice(0, char);
        if (char >= full.length) next[i]![field === "cmd" ? "cmdDone" : "outDone"] = true;
        return next;
      });
      if (char >= full.length) {
        step += 1;
        char = 0;
        setTimeout(tick, 320);
      } else {
        setTimeout(tick, SPEED);
      }
    };
    const start = setTimeout(tick, 500);
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
  }, []);

  return (
    <div className="brut overflow-hidden rounded-3xl bg-terminal">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b-4 border-border bg-card px-4 py-2">
        <span className="flex gap-1.5">
          <i className="brut-sm h-3 w-3 rounded-full bg-bubblegum" />
          <i className="brut-sm h-3 w-3 rounded-full bg-lemon" />
          <i className="brut-sm h-3 w-3 rounded-full bg-mint" />
        </span>
        <span className="truncate text-center font-mono text-xs font-bold">
          bhumik@portfolio:~$
        </span>
        <span className="w-8" />
      </div>
      <div className="space-y-3 p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
        {text.map((line, i) => (
          <div key={i}>
            <p className="text-terminal-foreground">
              <span className="opacity-70">$ </span>
              {line.cmd}
              {!line.cmdDone && line.cmd.length > 0 ? (
                <span className="animate-blink">▌</span>
              ) : null}
            </p>
            {line.cmdDone ? (
              <p className="text-primary-foreground">
                {line.out}
                {!line.outDone ? <span className="animate-blink">▌</span> : null}
              </p>
            ) : null}
          </div>
        ))}
        <p className="text-terminal-foreground">
          <span className="opacity-70">guest@bhumik:~$</span>{" "}
          <span className="animate-blink">▌</span>
        </p>
      </div>
    </div>
  );
}
