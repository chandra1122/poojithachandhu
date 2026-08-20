import Link from "next/link";

type SparkleMarkProps = {
  className: string;
};

function SparkleMark({ className }: SparkleMarkProps) {
  return <span className={className} aria-hidden="true" />;
}

export default function ThankYouPage() {
  return (
    <main className="thank-you-scene relative min-h-screen overflow-hidden px-4 py-4 sm:px-6 sm:py-8 lg:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(250,204,21,0.12),transparent_22%),radial-gradient(circle_at_18%_16%,rgba(56,189,248,0.15),transparent_16%),radial-gradient(circle_at_82%_18%,rgba(244,63,94,0.16),transparent_16%)]" />

      <Balloon className="balloon-1 left-[8%] top-[8%]" color="#38bdf8" />
      <Balloon className="balloon-2 right-[10%] top-[10%]" color="#f472b6" />
      <Balloon className="balloon-3 hidden sm:block left-[18%] top-[18%]" color="#f59e0b" />
      <Balloon className="balloon-4 hidden sm:block right-[22%] top-[20%]" color="#a78bfa" />

      <FlashBurst className="flash-1 left-[12%] top-[24%]" />
      <FlashBurst className="flash-2 hidden sm:block right-[14%] top-[30%]" />
      <FlashBurst className="flash-3 hidden sm:block left-[28%] top-[56%]" />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <p className="animate-enter text-xs font-semibold uppercase tracking-[0.3em] text-zinc-300">
          RSVP Confirmed
        </p>

        <h1 className="animate-enter mt-2 text-2xl font-black leading-tight text-white sm:text-5xl">
          Get Ready For Some Fun
        </h1>

        <p className="animate-enter mt-2 max-w-2xl text-xs text-zinc-200 sm:text-base">
          Thank you for your RSVP. We cannot wait to celebrate with you at the
          trampoline party.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold">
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

        <div className="scene-stage relative mt-2 h-[10rem] w-full max-w-4xl sm:mt-5 sm:h-[16rem] lg:h-[18rem]">
          <div className="scene-ground absolute bottom-5 left-1/2 h-2.5 w-[72%] -translate-x-1/2 rounded-full bg-zinc-500/35 blur-[1px]" />
          <div className="scene-trampoline absolute bottom-6 left-1/2 h-1.5 w-[70%] -translate-x-1/2 rounded-full bg-sky-400/18" />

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

type BalloonProps = {
  className: string;
  color: string;
};

function Balloon({ className, color }: BalloonProps) {
  return (
    <div className={`balloon pointer-events-none absolute ${className}`}>
      <svg width="40" height="62" viewBox="0 0 54 84" aria-hidden="true">
        <ellipse cx="27" cy="26" rx="18" ry="22" fill={color} />
        <path d="M27 48 L24 60 L30 60 Z" fill={color} />
        <path d="M27 60 C24 68, 25 73, 21 83" stroke="#e4e4e7" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  );
}

type FlashBurstProps = {
  className: string;
};

function FlashBurst({ className }: FlashBurstProps) {
  return (
    <svg className={`flash pointer-events-none absolute ${className}`} width="34" height="34" viewBox="0 0 44 44" aria-hidden="true">
      <path d="M22 0 L26 14 L40 22 L26 30 L22 44 L18 30 L4 22 L18 14 Z" fill="#fde68a" opacity="0.95" />
      <path d="M22 8 L24 17 L33 22 L24 27 L22 36 L20 27 L11 22 L20 17 Z" fill="#fff7ed" opacity="0.78" />
    </svg>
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
