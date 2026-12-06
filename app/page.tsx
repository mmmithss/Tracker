import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import { Suspense } from "react";

const STAT_PLACEHOLDERS = [
  {
    label: "ACTIVE TRACKERS",
    value: "00",
    note: "NO TRACKERS CREATED",
    accentBorder: "border-[#ccff00]",
    shadow: "brutal-shadow-lime",
    badgeBg: "bg-[#ccff00] text-black",
  },
  {
    label: "EVENTS TODAY",
    value: "00",
    note: "STREAM IDLE",
    accentBorder: "border-[#00f0ff]",
    shadow: "brutal-shadow-cyan",
    badgeBg: "bg-[#00f0ff] text-black",
  },
  {
    label: "COMPLETION RATE",
    value: "--%",
    note: "AWAITING FIRST ENTRY",
    accentBorder: "border-[#ff2e93]",
    shadow: "brutal-shadow-pink",
    badgeBg: "bg-[#ff2e93] text-black",
  },
  {
    label: "SYSTEM STREAK",
    value: "00D",
    note: "STANDBY MODE",
    accentBorder: "border-[#a855f7]",
    shadow: "brutal-shadow-violet",
    badgeBg: "bg-[#a855f7] text-black",
  },
] as const;

const SIDEBAR_ITEMS = [
  { label: "OVERVIEW", tag: "01", active: true },
  { label: "TRACKERS", tag: "02", active: false },
  { label: "ACTIVITY LOG", tag: "03", active: false },
  { label: "ANALYTICS", tag: "04", active: false },
  { label: "SETTINGS", tag: "05", active: false },
] as const;

async function UserGreeting() {
  const user = await currentUser();

  if (!user) {
    return (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-black/75">
            AUTH STATUS // GUEST PREVIEW
          </p>
          <h1 className="mt-1 text-3xl font-black uppercase tracking-tight text-black sm:text-4xl">
            EMPTY LANDING DASHBOARD
          </h1>
          <p className="mt-2 max-w-2xl font-mono text-sm font-medium text-black/80">
            Your neon brutalism workspace is armed and ready. Sign in or create an
            account to unlock personal tracking streams.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <SignInButton mode="modal">
            <button
              type="button"
              className="cursor-pointer border-2 border-black bg-black px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#ccff00] brutal-shadow-white transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5"
            >
              SIGN IN →
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button
              type="button"
              className="cursor-pointer border-2 border-black bg-white px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black brutal-shadow-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5"
            >
              CREATE ACCOUNT
            </button>
          </SignUpButton>
        </div>
      </div>
    );
  }

  const displayName =
    user.firstName ||
    user.username ||
    user.emailAddresses[0]?.emailAddress ||
    "OPERATOR";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-black/75">
          AUTH STATUS // SESSION VERIFIED
        </p>
        <h1 className="mt-1 text-3xl font-black uppercase tracking-tight text-black sm:text-4xl">
          WELCOME, {displayName}
        </h1>
        <p className="mt-2 max-w-2xl font-mono text-sm font-medium text-black/80">
          Your dashboard is currently empty. Add your first tracker module or
          connect a data stream when you are ready.
        </p>
      </div>
      <div className="shrink-0 border-2 border-black bg-black px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#ccff00]">
        WORKSPACE // CLEAN SLATE
      </div>
    </div>
  );
}

function HeaderAuthControls() {
  return (
    <Suspense
      fallback={
        <div className="h-9 w-36 border-2 border-zinc-700 bg-zinc-900 font-mono text-[11px] flex items-center justify-center text-zinc-400">
          AUTH LOADING...
        </div>
      }
    >
      <div className="flex items-center gap-3">
        <Show when="signed-out">
          <SignInButton>
            <button
              type="button"
              className="cursor-pointer border-2 border-[#00f0ff] bg-[#070709] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#00f0ff] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#00f0ff] hover:text-black"
            >
              Sign In
            </button>
          </SignInButton>
          <SignUpButton>
            <button
              type="button"
              className="cursor-pointer border-2 border-black bg-[#ccff00] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-black brutal-shadow-pink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              Sign Up
            </button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <div className="flex items-center gap-3 border-2 border-[#ccff00] bg-[#111116] px-3 py-1">
            <span className="hidden font-mono text-[11px] font-bold uppercase tracking-wider text-[#ccff00] sm:inline">
              SIGNED IN
            </span>
            <UserButton />
          </div>
        </Show>
      </div>
    </Suspense>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Top Brutalist Bar */}
      <header className="sticky top-0 z-30 border-b-2 border-[#ccff00] bg-[#070709]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="border-2 border-black bg-[#ccff00] px-3 py-1 font-mono text-sm font-black uppercase tracking-widest text-black brutal-shadow-cyan"
            >
              TRACKER
            </Link>
            <span className="hidden border-2 border-zinc-700 bg-[#111116] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-300 sm:inline-block">
              DASHBOARD // V0.1
            </span>
          </div>

          <HeaderAuthControls />
        </div>
      </header>

      {/* Main Dashboard Shell */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[240px_1fr]">
        {/* Left Navigation Rail */}
        <aside className="flex flex-col justify-between gap-6 border-2 border-zinc-800 bg-[#111116] p-4 brutal-shadow-ink">
          <div>
            <div className="mb-4 flex items-center justify-between border-b-2 border-zinc-800 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-400">
                NAVIGATION
              </span>
              <span className="h-2.5 w-2.5 bg-[#ccff00]" />
            </div>

            <nav aria-label="Dashboard sections" className="flex flex-col gap-2">
              {SIDEBAR_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className={
                    item.active
                      ? "flex items-center justify-between border-2 border-black bg-[#00f0ff] px-3 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-black brutal-shadow-ink"
                      : "flex items-center justify-between border-2 border-zinc-800 bg-[#070709] px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 transition-colors hover:border-[#ccff00] hover:text-[#ccff00]"
                  }
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] opacity-75">/{item.tag}</span>
                </div>
              ))}
            </nav>
          </div>

          <div className="border-2 border-zinc-800 bg-[#070709] p-3 font-mono text-[11px]">
            <div className="flex items-center justify-between text-zinc-400">
              <span>ENGINE</span>
              <span className="font-bold text-[#ccff00]">NEXT 16</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-zinc-400">
              <span>AUTH</span>
              <span className="font-bold text-[#00f0ff]">CLERK</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-zinc-400">
              <span>STATE</span>
              <span className="font-bold text-[#ff2e93]">EMPTY</span>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex flex-col gap-6">
          {/* Hero / Greeting Banner */}
          <section className="border-2 border-black bg-[#ccff00] p-6 brutal-shadow-pink">
            <Suspense
              fallback={
                <div className="font-mono text-sm font-bold uppercase text-black">
                  LOADING WORKSPACE HEADER...
                </div>
              }
            >
              <UserGreeting />
            </Suspense>
          </section>

          {/* 4 Empty Metric Slots */}
          <section
            aria-label="Dashboard metrics"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {STAT_PLACEHOLDERS.map((stat) => (
              <div
                key={stat.label}
                className={`border-2 ${stat.accentBorder} bg-[#111116] p-4 ${stat.shadow}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    {stat.label}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 font-mono text-[10px] font-black uppercase ${stat.badgeBg}`}
                  >
                    0
                  </span>
                </div>
                <p className="mt-4 font-mono text-4xl font-black tracking-tight text-white">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  {stat.note}
                </p>
              </div>
            ))}
          </section>

          {/* Empty State Canvas Grid */}
          <section className="grid flex-1 grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
            {/* Primary Empty Canvas */}
            <div className="flex min-h-[280px] flex-col items-center justify-center border-2 border-dashed border-[#00f0ff] bg-[#111116] p-8 text-center brutal-shadow-cyan">
              <div className="border-2 border-black bg-[#ff2e93] px-3 py-1 font-mono text-xs font-black uppercase tracking-widest text-black">
                EMPTY DASHBOARD CANVAS
              </div>
              <h2 className="mt-5 text-2xl font-black uppercase tracking-tight text-white">
                NO MODULES MOUNTED YET
              </h2>
              <p className="mt-2 max-w-md font-mono text-xs leading-relaxed text-zinc-400">
                This landing dashboard intentionally starts empty. Plug in your
                tracker cards, metrics, or tables here as you build out the app.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/sign-in"
                  className="border-2 border-[#ccff00] bg-[#070709] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ccff00] transition-colors hover:bg-[#ccff00] hover:text-black"
                >
                  AUTH PORTAL
                </Link>
                <span className="border-2 border-zinc-700 bg-[#18181f] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                  READY FOR WIDGETS
                </span>
              </div>
            </div>

            {/* Secondary Empty Feed */}
            <div className="flex flex-col justify-between border-2 border-zinc-700 bg-[#111116] p-5 brutal-shadow-violet">
              <div>
                <div className="flex items-center justify-between border-b-2 border-zinc-800 pb-3">
                  <h2 className="font-mono text-xs font-black uppercase tracking-widest text-white">
                    RECENT ACTIVITY
                  </h2>
                  <span className="border border-[#a855f7] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#a855f7]">
                    IDLE
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-3">
                  {[1, 2, 3].map((slot) => (
                    <div
                      key={slot}
                      className="flex items-center justify-between border-2 border-zinc-800 bg-[#070709] px-3 py-3 font-mono text-xs text-zinc-500"
                    >
                      <span>
                        SLOT_0{slot} {"//"} NO EVENT
                      </span>
                      <span className="text-zinc-600">--:--</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t-2 border-zinc-800 pt-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                CLERK AUTHENTICATION ACTIVE // WAITING FOR FIRST EVENT
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
