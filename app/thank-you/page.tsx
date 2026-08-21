import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You",
  robots: {
    index: false,
    follow: false,
  },
};

type SparkleMarkProps = {
  className: string;
};

function SparkleMark({ className }: SparkleMarkProps) {
  return <span className={className} aria-hidden="true" />;
}

export default function ThankYouPage() {
  return (
    <main className="thank-you-scene relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-7 sm:px-6 sm:py-8 lg:px-12 lg:py-12">
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center text-center">
        <p className="animate-enter text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-zinc-300 sm:text-xs">
          RSVP Confirmed
        </p>

        <h1 className="animate-enter mt-3 text-[2rem] font-black leading-[0.9] tracking-[-0.06em] text-white sm:mt-4 sm:text-[4rem] lg:text-[5rem]">
          Get Ready For Some Fun
        </h1>

        <p className="animate-enter mt-3 max-w-3xl text-[0.72rem] leading-relaxed text-zinc-200 sm:mt-4 sm:text-base">
          Thank you for your RSVP. We cannot wait to celebrate with you at the
          trampoline party.
        </p>

        <div className="animate-enter mt-5 w-full max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_32px_rgba(2,6,23,0.3)] backdrop-blur-md sm:p-5">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-zinc-300 sm:text-[0.68rem]">
            Event Flow
          </p>
          <div className="mt-4 grid gap-3 text-left sm:grid-cols-2">
            <div className="rounded-xl border border-sky-400/20 bg-sky-400/5 p-3">
              <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-sky-200">
                Play Area
              </p>
              <p className="mt-2 text-sm font-semibold text-white sm:text-base">
                1:45 PM - 4:00 PM
              </p>
            </div>
            <div className="rounded-xl border border-fuchsia-400/20 bg-fuchsia-400/5 p-3">
              <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-fuchsia-200">
                Eat & Cake Cutting
              </p>
              <p className="mt-2 text-sm font-semibold text-white sm:text-base">
                4:00 PM - 4:40 PM
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold sm:mt-7">
          <a
            href="/api/calendar"
            className="rounded-full bg-sky-400 px-5 py-3 text-black shadow-[0_10px_30px_rgba(56,189,248,0.28)] transition hover:-translate-y-0.5 hover:bg-sky-300"
          >
            Add To Calendar
          </a>
          <Link
            href="/"
            className="rounded-full border border-white/20 bg-white/5 px-5 py-3 text-zinc-100 transition hover:bg-white/10"
          >
            Back To RSVP
          </Link>
        </div>

        <div className="scene-stage relative mt-2 h-[8.5rem] w-full max-w-[95%] sm:mt-5 sm:max-w-5xl sm:h-[14rem] lg:h-[16rem]">
          <div className="scene-ground absolute bottom-5 left-1/2 hidden h-2.5 w-[72%] -translate-x-1/2 rounded-full bg-zinc-500/35 blur-[1px] sm:block" />
          <div className="scene-trampoline absolute bottom-6 left-1/2 hidden h-1.5 w-[70%] -translate-x-1/2 rounded-full bg-sky-400/18 sm:block" />

          <div className="kid jumper absolute bottom-5 left-[12%] scale-[0.65] sm:bottom-12 sm:scale-100">
            <CartoonJumper shirtColor="#60a5fa" />
          </div>
          <div className="kid jumper jumper-2 absolute bottom-5 left-[39%] scale-[0.65] sm:bottom-12 sm:scale-100">
            <CartoonJumper shirtColor="#f59e0b" />
          </div>
          <div className="kid jumper jumper-3 absolute bottom-5 left-[65%] scale-[0.65] sm:bottom-12 sm:scale-100">
            <CartoonJumper shirtColor="#f43f5e" />
          </div>

          <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-end gap-3 sm:gap-8">
            <SparkleMark className="spark-1 mb-5 sm:mb-24" />
            <SparkleMark className="spark-2 mb-6 sm:mb-32" />
            <SparkleMark className="spark-3 mb-4 sm:mb-20" />
          </div>
        </div>

      </div>
    </main>
  );
}


type CartoonJumperProps = {
  shirtColor: string;
};

function CartoonJumper({ shirtColor }: CartoonJumperProps) {
  return (
    <svg width="56" height="72" viewBox="0 0 72 92" role="img" aria-label="Jumping cartoon child">
      <ellipse cx="36" cy="87" rx="13" ry="3" fill="#27272a" opacity="0.45" />
      <circle cx="36" cy="24" r="11" fill="#f4c9a0" />
      <path d="M25 23 Q36 11 47 23 L46 17 Q36 8 26 17 Z" fill="#111827" />
      <circle cx="32" cy="24" r="1.1" fill="#111827" />
      <circle cx="40" cy="24" r="1.1" fill="#111827" />
      <path d="M33 29 Q36 31 39 29" stroke="#9a3412" strokeWidth="1" fill="none" />

      <path d="M24 40 Q36 31 48 40 L45 65 Q36 72 27 65 Z" fill={shirtColor} />
      <rect x="18" y="43" width="6" height="20" rx="3" fill="#f4c9a0" />
      <rect x="48" y="43" width="6" height="20" rx="3" fill="#f4c9a0" />

      <rect x="29" y="65" width="6" height="17" rx="3" fill="#e2e8f0" />
      <rect x="37" y="65" width="6" height="17" rx="3" fill="#e2e8f0" />
      <rect x="28" y="80" width="8" height="4" rx="2" fill="#cbd5e1" />
      <rect x="36" y="80" width="8" height="4" rx="2" fill="#cbd5e1" />
    </svg>
  );
}
