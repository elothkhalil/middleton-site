"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
  Instagram,
  Youtube,
  Linkedin,
  Quote,
  Sparkles,
} from "lucide-react";

/* -------------------- Platinum button style -------------------- */
const platinumBtnBase =
  "relative inline-flex items-center justify-center rounded-2xl px-5 py-3 font-semibold transition active:scale-[.99] shadow-[0_0_0_1px_rgba(0,0,0,.04),_0_10px_20px_rgba(0,0,0,.10)]";
const platinumShine =
  "before:absolute before:inset-0 before:rounded-2xl before:bg-[linear-gradient(120deg,rgba(255,255,255,.6)_0%,rgba(255,255,255,1)_20%,rgba(255,255,255,.5)_40%,rgba(255,255,255,0)_70%)] before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-700";
const platinumGradient =
  "bg-[linear-gradient(180deg,#f5f7fa_0%,#e6e9ef_48%,#cfd4dd_52%,#f5f7fa_100%)] text-zinc-900";

function PlatinumButton({
  children,
  className = "",
  asChild,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      className={`${platinumBtnBase} ${platinumShine} ${platinumGradient} ${className}`}
      asChild={asChild}
      variant="ghost"
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          {children}
        </>
      )}
    </Button>
  );
}

/* --------------------------------- Data --------------------------------- */

// Hero rotating lines
const HERO_LINES = [
  "Develop. Lead. Excel.",
  "Unlock Your Potential.",
  "Middleton Method.",
];

// Quotes ticker (client list + a few originals)
const quotes = [
  "Excellence is a standard. Leadership is a behavior.",
  "TEAM = Together Everyone Achieves More.",
  "It is amazing how much you can accomplish when it doesn't matter who gets the credit.",
  "Move well before you move more.",
  "Master Your Habits.",
  "Be proud of the person you're becoming, even if no one else notices your efforts.",
  "Champions repeat what most people do occasionally.",
  "Leaders must be close enough to relate to others, but far enough ahead to motivate them.",
  "Change your thoughts, change your life.",
  "Whether you think you can, or you think you can't – you're right.",
  "Never underestimate your ability, never overestimate your work ethic.",
  "Everything rises and falls on leadership.",
  "Leadership is developed, not discovered.",
  "Don't ever be impressed with goal setting; be impressed with goal getting.",
  "Win the day.",
  "You don’t build a business — you build people, then people build the business.",
  "You don’t rise to the level of your goals — you fall to the level of your systems.",
  "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
  "Slow feet don’t eat — stay grinding.",
  "I can do all things through Christ who strengthens me.",
  "Great vision without great people is irrelevant.",
  "Standards high. Effort relentless. Results Not Optional.",
];

type Program = {
  key: string;
  title: string;
  status: "available" | "soon";
  img?: string;
  what?: string;
  who?: string;
  includes?: string[];
  cta?: { label: string; href: string };
};

const programs: Program[] = [
  {
    key: "vlu",
    title: "Vertical Leap Unleashed",
    status: "available",
    img: "/programs/vlu-female.png",
    what:
      "A complete jump performance system that builds elastic strength, landing control, and max intent safely.",
    who:
      "Athletes in field & court sports (HS to Pro) and coaches who want a proven progression.",
    includes: [
      "12-week progressive plan (3 phases)",
      "Video demos + coaching cues",
      "Landing & tendon prep module",
      "Sprint + jump microdosing templates",
      "Access to updates for 12 months",
    ],
    cta: { label: "Buy Now", href: "#pay-vlu" },
  },
  {
    key: "agility",
    title: "Agility Unleashed",
    status: "soon",
    img: "/programs/agility.png",
  },
  {
    key: "mindset",
    title: "Midleton Mindset",
    status: "soon",
    img: "/programs/mindset.png",
  },
  {
    key: "leadership",
    title: "Leadership Lab",
    status: "soon",
    img: "/programs/Leadership.png",
  },
];

/* ------------------------------- Component ------------------------------ */

export default function MiddletonMethodSite() {
  const [selectedProgram, setSelectedProgram] =
    useState<Program["key"]>("vlu");
  const active = useMemo(
    () => programs.find((p) => p.key === selectedProgram)!,
    [selectedProgram]
  );

  const [heroIndex, setHeroIndex] = useState(0);

  // Rotate hero lines
  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_LINES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-black text-zinc-50">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-black/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* BRAND with logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/brand/mm-logo.png"
              alt="Middleton Method logo"
              width={40}
              height={40}
              priority
              className="h-10 w-10 rounded-xl bg-black object-contain ring-1 ring-white/10"
            />
            <span className="text-xl font-extrabold tracking-tight">
              Middleton Method
            </span>
          </div>

          <nav className="hidden gap-2 md:flex">
            <a
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white"
              href="#method"
            >
              The Method
            </a>
            <a
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white"
              href="#programs"
            >
              Programs
            </a>
            <a
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white"
              href="#consulting"
            >
              Work With Me
            </a>
            <a
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white"
              href="#about"
            >
              About
            </a>
            <a
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white"
              href="#resources"
            >
              Resources
            </a>
            <a
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white"
              href="#contact"
            >
              Contact
            </a>
          </nav>

          <PlatinumButton
            className="text-sm"
            onClick={() =>
              document
                .getElementById("consulting")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Get Coaching
          </PlatinumButton>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-black">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2">
          <div>
            <h1 className="space-y-1 text-4xl font-extrabold leading-tight md:text-6xl">
              <span className="metallic-heading block">
                {HERO_LINES[heroIndex]}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-zinc-300">
              Build Athletes. Build Leadership Excellence. Practical systems
              designed by Coach Mike Middleton. For teams and individuals.
              Where success and your future meet!
            </p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-red-500">
              *Results Not Optional
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <PlatinumButton
                onClick={() =>
                  document
                    .getElementById("programs")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Programs
              </PlatinumButton>
              <Button
                variant="outline"
                className="rounded-2xl border-zinc-600 bg-zinc-900/60 text-zinc-100 hover:bg-zinc-800"
                onClick={() =>
                  document
                    .getElementById("method")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                The Method
              </Button>
            </div>
          </div>

          {/* HERO IMAGE: Middleton Method logo full bleed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_top,#ffffff33,transparent_60%)] opacity-70 blur-2xl" />
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] border border-zinc-700 bg-gradient-to-b from-zinc-900 to-black shadow-[0_40px_120px_rgba(0,0,0,.9)]">
                <Image
                  src="/brand/mm-logo.png"
                  alt="Middleton Method"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 80vw, 400px"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quotes Ticker – faster scroll */}
        <div className="relative border-t border-zinc-800 bg-black">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
          <div className="mx-auto max-w-7xl overflow-hidden px-6 py-3">
            <div className="animate-[marquee_18s_linear_infinite] whitespace-nowrap [--gap:4rem]">
              {Array.from({ length: 2 }).map((_, loop) => (
                <span
                  key={loop}
                  className="mr-[var(--gap)] inline-flex items-center text-zinc-300 opacity-80"
                >
                  {quotes.map((q, i) => (
                    <span
                      key={`${loop}-${i}`}
                      className="mr-[var(--gap)] inline-flex items-center text-sm"
                    >
                      <Quote className="mr-2 h-4 w-4 opacity-60" /> {q}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE METHOD */}
      <section
        id="method"
        className="mx-auto max-w-7xl bg-[#eef0f4] px-6 py-16 text-zinc-900"
      >
        <div className="grid gap-8 md:grid-cols-3">
          {["Assess", "Build", "Lead"].map((t, i) => (
            <Card
              key={i}
              className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70"
            >
              <CardHeader>
                <CardTitle>{t}</CardTitle>
              </CardHeader>
              <CardContent className="text-zinc-700">
                {t === "Assess" &&
                  "Movement screen, jump test, and intent profiling to target what actually moves the needle."}
                {t === "Build" &&
                  "Elastic strength, landing mastery, and sprint mechanics layered with smart volume."}
                {t === "Lead" &&
                  "Coaching cues and leadership tools so athletes own the process — on and off the court."}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* PROGRAMS */}
      <section
        id="programs"
        className="mx-auto max-w-7xl bg-[#eef0f4] px-6 py-16 text-zinc-900"
      >
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">Programs</h2>
          <PlatinumButton onClick={() => setSelectedProgram("vlu")}>
            About Vertical Leap Unleashed
          </PlatinumButton>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <Card
              key={p.key}
              className={`border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 transition ${
                selectedProgram === p.key
                  ? "ring-2 ring-zinc-400/40"
                  : "hover:bg-white/90"
              }`}
              onClick={() => setSelectedProgram(p.key)}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{p.title}</span>
                  {p.status === "soon" ? (
                    <Badge className="rounded-full bg-zinc-200 text-zinc-700">
                      Coming soon
                    </Badge>
                  ) : (
                    <Badge className="rounded-full bg-emerald-500/15 text-emerald-700">
                      Live
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video rounded-xl border border-zinc-200 bg-white/60">
                  {p.img ? (
                    <Image
                      src={p.img}
                      alt={`${p.title} logo`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-contain p-4"
                      priority={p.key === "vlu"}
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center text-xs text-zinc-600">
                      Program image/logo
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Active Program Detail */}
        {active?.status === "available" && (
          <div className="mt-12 grid gap-8 md:grid-cols-5">
            <div className="md:col-span-3">
              <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
                <CardHeader>
                  <CardTitle>About {active.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 text-zinc-700">
                  <div>
                    <h4 className="mb-1 font-semibold text-zinc-900">
                      What it is
                    </h4>
                    <p>{active.what}</p>
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-zinc-900">
                      Who it's for
                    </h4>
                    <p>{active.who}</p>
                  </div>
                  <div>
                    <h4 className="mb-2 font-semibold text-zinc-900">
                      What's included
                    </h4>
                    <ul className="grid gap-2">
                      {active.includes!.map((it) => (
                        <li key={it} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-2 font-semibold text-zinc-900">
                      Success stories
                    </h4>
                    <div className="grid gap-4 md:grid-cols-3">
                      {[
                        {
                          name: "J. Carter – NCAA G",
                          quote:
                            "Added 7 cm to my approach jump in 8 weeks, but the real win was how fresh my knees felt.",
                        },
                        {
                          name: "S. Nguyen – Club VB",
                          quote:
                            "Landing drills changed everything for me. PR’d my block jump without extra volume.",
                        },
                        {
                          name: "Coach Rivera",
                          quote:
                            "Our girls stopped crashing forward on landings — fewer ankle rolls, better takeoffs.",
                        },
                      ].map((s) => (
                        <div
                          key={s.name}
                          className="rounded-xl border border-zinc-200 bg-white/60 p-4 text-sm"
                        >
                          <p className="italic opacity-90">“{s.quote}”</p>
                          <p className="mt-2 text-right text-xs text-zinc-600">
                            — {s.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {active.cta ? (
                      <PlatinumButton asChild>
                        <a
                          href={active.cta.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {active.cta.label}
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </PlatinumButton>
                    ) : null}
                    <Button className="rounded-2xl border-zinc-300 bg-white/70 text-zinc-900 hover:bg-white/90">
                      Preview in App
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6 md:col-span-2">
              <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
                <CardHeader>
                  <CardTitle>Program Assets</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-zinc-700">
                  <div className="rounded-lg border border-zinc-200 bg-white/60 p-3">
                    Sample screenshot placeholder
                  </div>
                  <div className="rounded-lg border border-zinc-200 bg-white/60 p-3">
                    PDF guide placeholder
                  </div>
                  <div className="rounded-lg border border-zinc-200 bg-white/60 p-3">
                    Demo video placeholder
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </section>

      {/* WORK WITH ME / CONSULTING */}
      <section
        id="consulting"
        className="mx-auto max-w-7xl bg-[#eef0f4] px-6 py-16 text-zinc-900"
      >
        <div className="mb-8">
          <h2 className="text-3xl font-bold">
            Work With Me — Coach Mike Consulting
          </h2>
        <p className="mt-2 max-w-2xl text-zinc-700">
            Take your athletes, team, or organization to the next level with
            personalized coaching and consulting. In-person or virtual.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
            <CardHeader>
              <CardTitle>Services</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-700">
              <ul className="grid gap-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                  In-person or virtual coaching
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                  Club consulting (movement screen, jump testing, team
                  training, program design)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                  Speaking engagements or team seminars
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
            <CardHeader>
              <CardTitle>Inquiry Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                className="grid gap-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  const values = Object.fromEntries(
                    new FormData(form).entries()
                  );
                  await fetch("/api/contact", {
                    method: "POST",
                    body: JSON.stringify(values),
                  });
                  alert("Thanks! I’ll get back to you.");
                  form.reset();
                }}
              >
                <Input name="name" placeholder="Name" />
                <Input name="contact" placeholder="Contact (email or phone)" />
                <Textarea
                  name="message"
                  placeholder="What you're looking for"
                  rows={5}
                />
                <PlatinumButton type="submit">Send Inquiry</PlatinumButton>
              </form>
            </CardContent>
          </Card>

          {/* Mike's photo */}
          <Card className="overflow-hidden border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
            <CardHeader>
              <CardTitle>Coach Mike</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white/60">
                <Image
                  src="/hero/mike.png"
                  alt="Coach Mike Middleton"
                  fill
                  sizes="(max-width: 1024px) 33vw, 400px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-3 text-sm text-zinc-700">
                Personalized support for athletes and teams.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto max-w-7xl bg-[#eef0f4] px-6 py-16 text-zinc-900"
      >
        <div className="grid gap-8 md:grid-cols-4">
          <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 md:col-span-2">
            <CardHeader>
              <CardTitle>About Coach Mike</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="text-sm text-zinc-700">
                  Short bio placeholder. Add coaching background,
                  certifications, and a photo. Keep it human and practical.
                </div>
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white/60">
                  <Image
                    src="/hero/mike.png"
                    alt="Coach Mike Middleton portrait"
                    fill
                    sizes="(max-width: 1024px) 50vw, 400px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
            <CardHeader>
              <CardTitle>Affiliates</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-700">
              <ul className="space-y-2">
                <li>
                  <a className="underline underline-offset-4" href="#">
                    Partner 1 (ambassador link)
                  </a>
                </li>
                <li>
                  <a className="underline underline-offset-4" href="#">
                    Partner 2 (ambassador link)
                  </a>
                </li>
                <li>
                  <a className="underline underline-offset-4" href="#">
                    Partner 3 (ambassador link)
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
            <CardHeader>
              <CardTitle>Complimentary Resources</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-700">
              <ul className="space-y-2">
                <li>
                  Warm-up PDF, jump day template, and more live below in the
                  Performance Tools & Resources section.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* PERFORMANCE TOOLS & RESOURCES (charts + doc downloads) */}
      <section
        id="resources"
        className="mx-auto max-w-7xl bg-[#eef0f4] px-6 py-16 text-zinc-900"
      >
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Performance Tools & Resources</h2>
          <p className="mt-2 max-w-2xl text-zinc-700">
            Practical tools athletes and coaches can use right away — vertical
            jump standards, RPE guidance, and plug-and-play warm-up, training
            hours, and recovery frameworks.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Charts */}
          <div className="space-y-6">
            <Card className="border-zinc-300 bg-white">
              <CardHeader>
                <CardTitle>Vertical Leap — Height in Inches</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white">
                  <Image
                    src="/resources/Vertical Leap Norms_Middleton Method.png"
                    alt="Middleton Method Vertical Leap height in inches chart"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-contain p-2"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-zinc-300 bg-white">
              <CardHeader>
                <CardTitle>Rating of Perceived Exertion (RPE Scale)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-zinc-200 bg-black">
                  <Image
                    src="/resources/rpe-scale.png"
                    alt="Middleton Method Rating of Perceived Exertion scale"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-contain p-2"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Downloadable guides – filenames EXACT as client provided */}
          <div>
            <h3 className="text-xl font-semibold">Downloadable Training Guides</h3>
            <p className="mt-2 text-sm text-zinc-700">
              These files keep the exact filenames your athletes and coaches already
              recognize. <span className="font-semibold">Click a card to download.</span>
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {/* Dynamic Warm-Up */}
              <a
                href="/resources/Dynamic_Warmup_Middleton_Method_Final.docx"
                download="Dynamic_Warmup_Middleton_Method_Final.docx"
                className="block h-full"
              >
                <Card className="flex h-full flex-col justify-between border-zinc-300 bg-white/90 transition hover:-translate-y-0.5 hover:shadow-lg cursor-pointer">
                  <CardHeader>
                    <CardTitle>Dynamic Warm-Up</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between text-sm text-zinc-700">
                    <p>
                      Dynamic warm-up sequence to prep joints, tendons, and nervous
                      system before jump or speed sessions.
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                      <span className="truncate">
                        Dynamic_Warmup_Middleton_Method_Final.docx
                      </span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                        Download
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </a>

              {/* Training Hours Recommendation */}
              <a
                href="/resources/Middleton Method Training Hours Recommendation (2).docx"
                download="Middleton Method Training Hours Recommendation (2).docx"
                className="block h-full"
              >
                <Card className="flex h-full flex-col justify-between border-zinc-300 bg-white/90 transition hover:-translate-y-0.5 hover:shadow-lg cursor-pointer">
                  <CardHeader>
                    <CardTitle>Training Hours Recommendation</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between text-sm text-zinc-700">
                    <p>
                      Recommended training hours and structure across age groups so work
                      and recovery stay in balance.
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                      <span className="truncate">
                        Middleton Method Training Hours Recommendation (2).docx
                      </span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                        Download
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </a>

              {/* Post-Workout Recovery */}
              <a
                href="/resources/Post_Workout_Recovery_Middleton_Method_Final.docx"
                download="Post_Workout_Recovery_Middleton_Method_Final.docx"
                className="block h-full sm:col-span-2"
              >
                <Card className="flex h-full flex-col justify-between border-zinc-300 bg-white/90 transition hover:-translate-y-0.5 hover:shadow-lg cursor-pointer">
                  <CardHeader>
                    <CardTitle>Post-Workout Recovery</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between text-sm text-zinc-700">
                    <p>
                      Simple recovery framework (nutrition, sleep, soft-tissue) to help
                      athletes absorb the work and stay healthy.
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                      <span className="truncate">
                        Post_Workout_Recovery_Middleton_Method_Final.docx
                      </span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                        Download
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRAIN IN PERSON */}
      <section className="mx-auto max-w-7xl bg-[#eef0f4] px-6 py-16 text-zinc-900">
        <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
          <CardHeader>
            <CardTitle>
              Train with Coach Mike in Person @ Lifetime Johns Creek
            </CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-700">
            Add schedule details or a Calendly link. Include address and a quick
            note on facility access.
          </CardContent>
        </Card>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="mx-auto max-w-7xl bg-[#eef0f4] px-6 py-16 text-zinc-900"
      >
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-700">
              <div className="flex items-center gap-4 text-sm">
                <a
                  className="inline-flex items-center gap-2 hover:opacity-80"
                  href="mailto:coach@example.com"
                >
                  <Mail className="h-4 w-4" /> coach@example.com
                </a>
                <span className="opacity-50">•</span>
                <a
                  className="inline-flex items-center gap-2 hover:opacity-80"
                  href="tel:+10000000000"
                >
                  <Phone className="h-4 w-4" /> +1 (000) 000-0000
                </a>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <a
                  className="hover:opacity-80"
                  href="#"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a className="hover:opacity-80" href="#" aria-label="YouTube">
                  <Youtube className="h-5 w-5" />
                </a>
                <a className="hover:opacity-80" href="#" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </CardContent>
          </Card>
          <Card className="border-zinc-300 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
            <CardHeader>
              <CardTitle>Newsletter</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-700">
              Build an email list with tips &amp; launch updates.
              <form
                className="mt-4 flex gap-3"
                onSubmit={(e) => e.preventDefault()}
              >
                <Input placeholder="Your email" className="bg-white/70" />
                <PlatinumButton type="button">Subscribe</PlatinumButton>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200 bg-[#eef0f4] py-10 text-zinc-700">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-sm md:flex-row">
          <p>
            © {new Date().getFullYear()} Middleton Method. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-zinc-900">
              Privacy
            </a>
            <a href="#" className="hover:text-zinc-900">
              Terms
            </a>
          </div>
        </div>
      </footer>

      {/* Metallic text + marquee keyframes */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes shineText {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .metallic-heading {
          background-image: linear-gradient(
            120deg,
            #aeb4bd 0%,
            #d9dde3 18%,
            #ffffff 40%,
            #c9cfd8 60%,
            #a0a6b1 80%,
            #8f959f 100%
          );
          background-size: 220% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow:
            0 10px 18px rgba(0,0,0,.85),
            0 4px 8px rgba(0,0,0,.8);
          animation: shineText 3.5s linear infinite;
          letter-spacing: 0.02em;
        }
      `}</style>
    </div>
  );
}
