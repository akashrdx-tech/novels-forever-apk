import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { Download, Globe, Headphones, Mic, ShieldCheck, Smartphone, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FlippingBook, GoldDust, InstallingPhone } from "@/components/install-visuals";
import { getInstallCount, recordInstall } from "@/lib/installs.functions";

const installCountOptions = queryOptions({
  queryKey: ["install-count"],
  queryFn: () => getInstallCount(),
});

// One install is counted per device, remembered in the browser.
const COUNTED_KEY = "novels-forever-install-counted";

const title = "Novels Forever — Install the Android App";
const description =
  "Download the Novels Forever app — the Urdu audio novel library by Nadia Nawaz — and install it on your Android phone in three easy steps.";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(installCountOptions),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
  errorComponent: LoadError,
  notFoundComponent: () => <p className="p-10 text-center">Page not found.</p>,
});

function LoadError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <p className="p-10 text-center text-muted-foreground">
      The page could not load. Please refresh and try again.
    </p>
  );
}

const steps = [
  {
    title: "Download",
    text: "Tap the Download button. The app file will be saved on your phone.",
    urdu: "Download button dabayen — app ki file phone mein save ho jaye gi.",
  },
  {
    title: "Allow install",
    text: "Open the downloaded file. If your phone asks, tap Settings and allow “Install unknown apps”.",
    urdu: "File kholen. Agar phone pooche to Settings mein “Install unknown apps” ko Allow kar dein.",
  },
  {
    title: "Install & enjoy",
    text: "Tap Install, then Open. Sign in and start listening.",
    urdu: "Install dabayen, phir Open. Bas — novels sunna shuru karein.",
  },
];

// Plain files in public/ so the logo and the app download work on any host.
const LOGO_URL = "/logo.png";
const APK_URL = "/downloads/novels-forever.apk";
const APK_SIZE_MB = "8.2";

/** Counts up to the target whenever it changes. */
function useCountUp(target: number) {
  const [shown, setShown] = useState(target);
  const from = useRef(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(target);
      from.current = target;
      return;
    }
    const start = from.current;
    const began = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / 1200);
      setShown(Math.round(start + (target - start) * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
      else from.current = target;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return shown;
}

function Index() {
  const { data } = useSuspenseQuery(installCountOptions);
  const shownCount = useCountUp(data.count);
  const queryClient = useQueryClient();
  const record = useServerFn(recordInstall);
  const countInstall = useMutation({
    mutationFn: () => record(),
    onSuccess: (result) => queryClient.setQueryData(installCountOptions.queryKey, result),
  });

  function handleDownload() {
    try {
      if (window.localStorage.getItem(COUNTED_KEY)) return;
      window.localStorage.setItem(COUNTED_KEY, "1");
    } catch {
      // Storage blocked: still count this install.
    }
    countInstall.mutate();
  }

  const downloadButton = (label: string) => (
    <Button
      asChild
      size="lg"
      className="h-14 rounded-full nf-shimmer bg-gold px-9 text-base font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
    >
      <a href={APK_URL} download="Novels-Forever.apk" onClick={handleDownload}>
        <Download className="nf-bounce size-5!" />
        {label}
      </a>
    </Button>
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-night" />
      <GoldDust />

      <div className="relative border-b border-border px-4 py-2 text-center text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
        <Mic className="mr-2 inline size-3 text-primary" />
        Channel owner &amp; narrator
        <span className="mx-2 text-border">|</span>
        <span className="font-display text-base tracking-normal text-primary normal-case italic">
          Nadia Nawaz
        </span>
      </div>

      <header className="relative mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5">
        <div className="flex min-w-0 items-center gap-3">
          <img src={LOGO_URL} alt="" width={44} height={44} className="size-11 shrink-0" />
          <div className="min-w-0">
            <p className="truncate font-display text-2xl leading-none font-semibold">
              Novels Forever
            </p>
            <p className="mt-1 truncate text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              Urdu audio novel library
            </p>
          </div>
        </div>
        <Button asChild variant="outline" className="shrink-0 rounded-full bg-transparent">
          <a href="https://novels-forever.vercel.app/" target="_blank" rel="noreferrer">
            <Globe />
            <span className="hidden sm:inline">Open website</span>
            <span className="sm:hidden">Website</span>
          </a>
        </Button>
      </header>

      <main className="relative mx-auto max-w-5xl px-5 pb-20">
        <section className="grid items-center gap-12 pt-8 sm:pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <p className="nf-enter text-xs tracking-[0.35em] text-primary uppercase">Android app</p>
            <h1
              className="nf-enter mt-3 font-display text-5xl leading-[1.05] font-semibold sm:text-7xl"
              style={{ animationDelay: "0.1s" }}
            >
              Every story, <span className="text-primary italic">one tap away</span>
            </h1>
            <p
              className="nf-enter mt-5 max-w-xl text-base text-muted-foreground sm:text-lg"
              style={{ animationDelay: "0.2s" }}
            >
              Install the Novels Forever app and listen to Urdu audio novels narrated by Nadia
              Nawaz — right from your phone.
            </p>

            <div className="nf-enter mt-9" style={{ animationDelay: "0.3s" }}>
              {downloadButton("Download App (APK)")}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Free · {APK_SIZE_MB} MB · For Android phones
            </p>

            <div
              className="nf-enter mt-9 flex items-center gap-4 rounded-2xl border border-border bg-card/70 px-7 py-5"
              style={{ animationDelay: "0.4s" }}
            >
              <Users className="size-7 text-primary" />
              <div className="text-left">
                <p
                  className="text-4xl leading-none font-bold text-primary tabular-nums"
                  data-testid="install-count"
                  data-count={data.count}
                >
                  {shownCount.toLocaleString("en-US")}
                </p>
                <p className="mt-1 text-xs tracking-[0.2em] text-muted-foreground uppercase">
                  Installs so far
                </p>
              </div>
            </div>
          </div>

          <InstallingPhone logoSrc={LOGO_URL} />
        </section>

        <section className="nf-reveal mt-20">
          <h2 className="text-center font-display text-4xl font-semibold">
            How to install <span className="text-primary italic">— install ka tareeqa</span>
          </h2>
          <ol className="mt-9 grid gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="nf-reveal rounded-2xl border border-border bg-card/70 p-6 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-gold text-base font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-foreground/90">{step.text}</p>
                <p className="mt-3 text-sm text-muted-foreground italic">{step.urdu}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="nf-reveal mt-14 grid gap-5 sm:grid-cols-3">
          {[
            { icon: Headphones, text: "Urdu audio novels, any time" },
            { icon: Smartphone, text: "Works on Android phones" },
            { icon: ShieldCheck, text: "Official app by Nadia Nawaz" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3 text-sm text-muted-foreground">
              <Icon className="size-5 shrink-0 text-primary" />
              {text}
            </div>
          ))}
        </section>

        <section className="nf-reveal mt-16 flex flex-col items-center rounded-3xl border border-border bg-card/70 px-6 py-12 text-center">
          <FlippingBook />
          <h2 className="mt-6 font-display text-4xl font-semibold">Ready to listen?</h2>
          <p className="mt-2 text-muted-foreground">Abhi app install karein aur sunna shuru karein.</p>
          <div className="mt-7">{downloadButton("Download App")}</div>
        </section>
      </main>

      <footer className="relative border-t border-border px-5 py-8 text-center text-sm text-muted-foreground">
        <p className="font-display text-xl text-foreground">Novels Forever</p>
        <p className="mt-1">
          Owner &amp; narrator: <span className="font-semibold text-primary">NADIA NAWAZ</span>
        </p>
      </footer>
    </div>
  );
}
