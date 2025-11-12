"use client";

import React, { useMemo, useState } from "react";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeProvider } from "@/components/theme-provider";
import { cookies } from "next/headers";
import { prisma } from "db/client";

const moods = [
  { key: "happy", emoji: "🌞", color: "bg-yellow-200 text-yellow-900" },
  { key: "moody", emoji: "🌧️", color: "bg-slate-200 text-slate-900" },
  { key: "inspired", emoji: "🌈", color: "bg-pink-200 text-pink-900" },
  { key: "calm", emoji: "🌿", color: "bg-green-200 text-green-900" },
  { key: "dreamy", emoji: "🌙", color: "bg-indigo-200 text-indigo-900" },
];

function DoodleStars() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full opacity-20 dark:opacity-40"
    >
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      {Array.from({ length: 40 }).map((_, i) => (
        <circle
          key={i}
          cx={((i * 53) % 100) + "%"}
          cy={((i * 37) % 100) + "%"}
          r={(i % 3) + 0.5}
          fill="url(#glow)"
        />
      ))}
    </svg>
  );
}

export default async function DashboardPage() {
  const [isNight, setIsNight] = useState(false);
  const [currentMood, setCurrentMood] = useState<string | null>(null);
  const user = JSON.parse((await cookies()).get("user")?.value || "{}");

  const entries = await prisma.entry.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 6,
  })

  const bgClass = useMemo(
    () =>
      isNight
        ? "from-[#0b1020] to-[#131b3a]"
        : "from-[#fff7e6] via-[#fffaf0] to-[#fdebd3]",
    [isNight]
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div
        className={`relative min-h-[100dvh] bg-gradient-to-br ${bgClass} transition-colors duration-500`}
        style={{
          backgroundImage: isNight
            ? undefined
            : "radial-gradient(ellipse at top left, rgba(255, 204, 153, 0.35), transparent 50%), radial-gradient(ellipse at bottom right, rgba(255, 214, 165, 0.3), transparent 45%)",
        }}
      >
        {/* subtle paper texture overlay for day, stars for night */}
        {!isNight && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'160\\' height=\\'160\\'><rect fill=\\'%23fff5e6\\' width=\\'100%\\' height=\\'100%\\'/><g fill=\\'%23f2e6d9\\' opacity=\\'0.55\\'><circle cx=\\'8\\' cy=\\'8\\' r=\\'1\\'/><circle cx=\\'40\\' cy=\\'24\\' r=\\'0.8\\'/><circle cx=\\'72\\' cy=\\'56\\' r=\\'0.6\\'/></g></svg>')",
              backgroundSize: "160px 160px",
            }}
          />
        )}
        {isNight && <DoodleStars />}

        <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {/* top bar */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium tracking-wide text-muted-foreground">
                my-journal
              </span>
              <span className="text-xs text-muted-foreground">
                · a cozy corner for your thoughts
              </span>
            </div>
            <Button
              variant="ghost"
              className="rounded-full border bg-white/60 px-4 py-2 text-xs lowercase shadow-sm backdrop-blur dark:bg-white/10"
              onClick={() => setIsNight((v) => !v)}
            >
              {isNight ? "switch to day" : "switch to night"}
            </Button>
          </div>

          {/* welcome banner */}
          <Card className="relative overflow-hidden border-none bg-white/70 shadow-md backdrop-blur dark:bg-white/10">
            <CardContent className="relative grid gap-4 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-xs text-muted-foreground">hey, dreamer 🌙</p>
                <h1 className="mt-1 text-2xl font-medium leading-tight tracking-tight">
                  ready to write today?
                </h1>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                  "sometimes the smallest sentences hold the biggest feelings.
                  take a breath, and let the words wander."
                </p>
              </div>
              <div className="justify-self-end">
                <Button className="rounded-full bg-primary px-5 py-2 text-xs lowercase shadow-sm hover:brightness-105">
                  new entry
                </Button>
              </div>
            </CardContent>
            {/* washi tape accent */}
            <div className="pointer-events-none absolute -top-2 left-8 h-6 w-24 rotate-[-6deg] bg-yellow-200/70 shadow sm:left-10" />
          </Card>

          {/* grid layout */}
          <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* journal preview grid */}
            <div className="md:col-span-2">
              <h2 className="mb-3 text-sm font-medium tracking-wide text-muted-foreground">
                recent pages
              </h2>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {mockEntries.map((e, i) => (
                  <li key={e.id} className="relative">
                    <div
                      className={`group relative aspect-[4/3] rotate-[${i % 2 ? -2 : 2}deg] rounded-md bg-white p-4 shadow-md ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-white/5`}
                      style={{
                        backgroundImage:
                          "linear-gradient(transparent 95%, rgba(0,0,0,0.06) 96%), repeating-linear-gradient(0deg, transparent, transparent 23px, rgba(0,0,0,0.03) 24px)",
                      }}
                    >
                      <div className="pointer-events-none absolute -top-2 left-6 h-6 w-10 rotate-2 bg-indigo-200/70 shadow-sm" />
                      <div className="flex h-full flex-col">
                        <span className="text-xs text-muted-foreground">
                          {e.date}
                        </span>
                        <h3 className="mt-1 text-lg font-medium">{e.title}</h3>
                        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                          {e.excerpt}
                        </p>
                        <div className="mt-auto pt-2">
                          <Button variant="ghost" className="text-xs lowercase">
                            open page
                          </Button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* right column widgets */}
            <div className="flex flex-col gap-6">
              {/* daily prompt */}
              <Card className="border-none bg-white/70 shadow-sm backdrop-blur dark:bg-white/10">
                <CardTitle className="px-4 pt-4 text-sm font-medium tracking-wide text-muted-foreground">
                  daily prompt
                </CardTitle>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✏️</span>
                    <div>
                      <p className="text-sm">what made you smile today?</p>
                      <Button
                        variant="ghost"
                        className="mt-3 h-8 rounded-full px-3 text-xs lowercase"
                      >
                        use prompt
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* mood tracker */}
              <Card className="border-none bg-white/70 shadow-sm backdrop-blur dark:bg-white/10">
                <CardTitle className="px-4 pt-4 text-sm font-medium tracking-wide text-muted-foreground">
                  mood tracker
                </CardTitle>
                <CardContent className="p-4">
                  <div className="flex flex-wrap gap-2">
                    {moods.map((m) => (
                      <button
                        key={m.key}
                        onClick={() => setCurrentMood(m.key)}
                        className={`rounded-full px-3 py-1 text-xs shadow-sm transition hover:-translate-y-0.5 ${
                          currentMood === m.key
                            ? m.color
                            : "bg-white text-foreground dark:bg-white/10"
                        }`}
                        aria-pressed={currentMood === m.key}
                      >
                        <span className="mr-1">{m.emoji}</span> {m.key}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* stats corner */}
              <Card className="border-none bg-white/70 shadow-sm backdrop-blur dark:bg-white/10">
                <CardTitle className="px-4 pt-4 text-sm font-medium tracking-wide text-muted-foreground">
                  stats
                </CardTitle>
                <CardContent className="grid grid-cols-3 gap-3 p-4 text-center">
                  <div className="rounded-md bg-gradient-to-br from-amber-200 to-rose-200 p-3 text-[10px] text-slate-900 dark:from-amber-300/20 dark:to-rose-300/20 dark:text-amber-50">
                    <div className="text-xl font-semibold">7</div>
                    day streak
                  </div>
                  <div className="rounded-md bg-gradient-to-br from-indigo-200 to-cyan-200 p-3 text-[10px] text-slate-900 dark:from-indigo-300/20 dark:to-cyan-300/20 dark:text-indigo-50">
                    <div className="text-xl font-semibold">12k</div>
                    total words
                  </div>
                  <div className="rounded-md bg-gradient-to-br from-emerald-200 to-lime-200 p-3 text-[10px] text-slate-900 dark:from-emerald-300/20 dark:to-lime-300/20 dark:text-emerald-50">
                    <div className="text-xl font-semibold">48m</div>
                    writing time
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <div className="relative w-full overflow-hidden rounded-md bg-white/60 p-3 text-center text-xs shadow-sm dark:bg-white/5">
                    <span>you earned a new badge: "gentle momentum" 🎉</span>
                    <span className="pointer-events-none absolute inset-0 animate-[confetti_2s_ease-in-out_forwards] bg-[url('data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 120 20\\'><g fill=\\'%23f59e0b\\'><circle cx=\\'10\\' cy=\\'10\\' r=\\'2\\'/></g><g fill=\\'%23ef4444\\'><rect x=\\'30\\' y=\\'9\\' width=\\'2\\' height=\\'2\\'/></g><g fill=\\'%233b82f6\\'><circle cx=\\'60\\' cy=\\'10\\' r=\\'1.5\\'/></g><g fill=\\'%2310b981\\'><polygon points=\\'90,9 92,11 88,11\\'/></g></svg>')] bg-repeat opacity-0 [background-size:120px_20px] [mask:linear-gradient(to_bottom,white,transparent_60%)]" />
                  </div>
                </CardFooter>
              </Card>
            </div>
          </section>
        </main>
      </div>
    </ThemeProvider>
  );
}
