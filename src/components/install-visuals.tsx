import type { CSSProperties } from "react";
import { BookOpen, BookText, CheckCircle2, Headphones, Library, Sparkle } from "lucide-react";

function vars(v: Record<string, string>): CSSProperties {
  return v as CSSProperties;
}

const dust = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 53 + 7) % 100}%`,
  size: 3 + (i % 4),
  dur: `${11 + (i % 6) * 2}s`,
  delay: `${-(i * 1.7)}s`,
}));

/** Gold dust drifting up behind the whole page. */
export function GoldDust() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {dust.map((d, i) => (
        <span
          key={i}
          className="nf-dust absolute bottom-0 rounded-full bg-primary/70"
          style={{
            left: d.left,
            width: d.size,
            height: d.size,
            ...vars({ "--nf-dur": d.dur, "--nf-delay": d.delay }),
          }}
        />
      ))}
    </div>
  );
}

const books = [
  { Icon: BookOpen, pos: "left-0 top-6", size: "size-14", rot: "-14deg", dur: "6s", delay: "0s" },
  { Icon: BookText, pos: "right-0 top-0", size: "size-12", rot: "12deg", dur: "7s", delay: "-2s" },
  { Icon: Headphones, pos: "-left-2 bottom-24", size: "size-11", rot: "8deg", dur: "5.5s", delay: "-1s" },
  { Icon: Library, pos: "right-1 bottom-16", size: "size-14", rot: "-6deg", dur: "6.5s", delay: "-3s" },
  { Icon: BookOpen, pos: "left-10 -bottom-2", size: "size-9", rot: "18deg", dur: "7.5s", delay: "-4s" },
];

const sparkles = [
  "left-6 top-0",
  "right-10 top-24",
  "left-2 top-1/2",
  "right-0 top-1/2",
  "left-16 bottom-10",
  "right-14 bottom-2",
];

/** A phone installing the app, with books floating around it. */
export function InstallingPhone({ logoSrc }: { logoSrc: string }) {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[27rem] w-[19rem] sm:w-[22rem]">
      {books.map(({ Icon, pos, size, rot, dur, delay }, i) => (
        <div
          key={i}
          className={`nf-float absolute ${pos} rounded-2xl border border-border bg-card/80 p-3 text-primary shadow-gold`}
          style={vars({ "--nf-rot": rot, "--nf-dur": dur, "--nf-delay": delay })}
        >
          <Icon className={size} strokeWidth={1.25} />
        </div>
      ))}
      {sparkles.map((pos, i) => (
        <Sparkle
          key={pos}
          className={`nf-twinkle absolute ${pos} size-4 fill-primary text-primary`}
          style={vars({ "--nf-delay": `${-i * 0.6}s`, "--nf-dur": `${2.4 + (i % 3) * 0.7}s` })}
        />
      ))}

      <div className="absolute top-4 left-1/2 h-[25rem] w-[12.5rem] -translate-x-1/2 rounded-[2.4rem] border-2 border-primary/50 bg-background p-2.5 shadow-gold">
        <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[1.9rem] bg-card px-4">
          <div className="absolute inset-0 bg-night" />
          <div className="absolute top-2 h-1.5 w-14 rounded-full bg-border" />
          <div className="relative flex size-24 items-center justify-center">
            <span className="nf-ring absolute inset-0 rounded-3xl border border-primary" />
            <span
              className="nf-ring absolute inset-0 rounded-3xl border border-primary"
              style={vars({ "--nf-delay": "-1.3s" })}
            />
            <img src={logoSrc} alt="" width={80} height={80} className="relative size-20" />
          </div>
          <p className="relative mt-4 font-display text-xl font-semibold">Novels Forever</p>
          <div className="relative mt-5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="nf-progress h-full rounded-full bg-gold" />
          </div>
          <div className="relative mt-3 h-5 w-full text-center text-xs text-muted-foreground">
            <span className="nf-installing absolute inset-0">Installing…</span>
            <span className="nf-installed absolute inset-0 flex items-center justify-center gap-1 font-semibold text-primary">
              <CheckCircle2 className="size-4" /> Installed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A small open book whose pages keep turning. */
export function FlippingBook() {
  return (
    <div aria-hidden="true" className="relative h-20 w-32 [perspective:700px]">
      <div className="absolute inset-0 rounded-md border border-primary/60 bg-card" />
      <div className="absolute inset-y-1 right-1 left-1/2 rounded-r-sm bg-foreground/90" />
      <div className="absolute inset-y-1 right-1/2 left-1 rounded-l-sm bg-foreground/80" />
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="nf-page absolute inset-y-1 right-1 left-1/2 rounded-r-sm border-l border-primary/40 bg-foreground"
          style={vars({ "--nf-delay": `${i * 0.5}s` })}
        >
          <span className="mx-2 mt-3 block h-0.5 rounded bg-gold-deep/60" />
          <span className="mx-2 mt-2 block h-0.5 rounded bg-gold-deep/50" />
          <span className="mx-2 mt-2 block h-0.5 w-1/2 rounded bg-gold-deep/50" />
        </div>
      ))}
      <div className="absolute inset-y-0 left-1/2 w-px bg-primary" />
    </div>
  );
}
