"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

type FormState = {
  fullName: string;
  email: string;
  adultsCount: string;
  kidsCount: string;
};

const initialForm: FormState = {
  fullName: "",
  email: "",
  adultsCount: "1",
  kidsCount: "1",
};

const EVENT_NAME = "Viraaj's Birthday Party";
const EVENT_DATE = "Saturday, August 29, 2026";
const EVENT_TIME = "1:45 PM - 5:00 PM";
const EVENT_VENUE = "Fieldhouse Polaris";
const EVENT_LOGO_URL = "/logos/fieldhouse-logo.svg";
const EVENT_ADDRESS_LINE1 = "1400 Polaris Parkway";
const EVENT_ADDRESS_LINE2 = "Columbus, OH 43240";
const EVENT_FULL_ADDRESS = `${EVENT_ADDRESS_LINE1}, ${EVENT_ADDRESS_LINE2}`;
const EVENT_DESTINATION_QUERY = `${EVENT_VENUE} ${EVENT_FULL_ADDRESS}`;
const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  EVENT_DESTINATION_QUERY
)}`;
const APPLE_MAPS_URL = `https://maps.apple.com/?q=${encodeURIComponent(
  EVENT_DESTINATION_QUERY
)}`;

export default function Home() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const adults = clampCount(form.adultsCount);
  const kids = clampCount(form.kidsCount);
  const totalAttendees = adults + kids;

  const canSubmit = useMemo(() => {
    return (
      form.fullName.trim().length > 1 &&
      form.email.trim().length > 5 &&
      totalAttendees > 0
    );
  }, [form.email, form.fullName, totalAttendees]);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateCount(key: "adultsCount" | "kidsCount", delta: number) {
    setForm((prev) => {
      const currentValue = clampCount(prev[key]);
      const nextValue = Math.max(1, Math.min(20, currentValue + delta));
      return { ...prev, [key]: String(nextValue) };
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          eventId: EVENT_NAME,
          attendance: "yes",
          partySize: String(totalAttendees),
          kidsCount: String(kids),
          guestNames: `Adults: ${adults}, Kids: ${kids}`,
        }),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Could not submit RSVP right now.");
      }

      router.push("/thank-you");
      setForm((prev) => ({
        ...initialForm,
        adultsCount: prev.adultsCount,
        kidsCount: prev.kidsCount,
      }));
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-4xl">
        <section className="black-card animate-enter overflow-visible rounded-3xl border border-zinc-800 p-6 sm:p-8">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.26em] text-zinc-300 sm:text-[0.8rem]">
            You&apos;re Invited
          </p>
          <h1 className="mt-3 max-w-[100%] text-[2.625rem] font-semibold leading-[0.86] tracking-[-0.07em] text-zinc-50 sm:text-[3.8rem] lg:text-[5.6rem]">
            <span
              className="inline-block text-[#dfeaf7]"
              style={{
                display: "inline-block",
                overflow: "visible",
                textShadow: "0 0 10px rgba(170, 210, 255, 0.08)",
              }}
            >
              Viraaj Birthday Party
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-[0.78rem] leading-6 text-zinc-300 sm:text-sm">
            You&apos;re invited to celebrate with us. We would love to have you there,
            and your presence means so much to us. Please fill out the form below
            to RSVP.
          </p>

          <div className="relative mt-6 overflow-hidden rounded-2xl border border-zinc-700/70 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-3 sm:p-4">
            <div className="relative grid gap-3 sm:grid-cols-2">
              <div className="flex min-h-24 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_20px_rgba(2,6,23,0.38)] backdrop-blur-xl">
                <div>
                  <div className="flex justify-center">
                    <svg viewBox="0 0 24 24" className="h-9 w-9 text-zinc-300" fill="none" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-zinc-100">{EVENT_DATE}</p>
                  <p className="text-xs font-semibold text-zinc-400">{EVENT_TIME}</p>
                </div>
              </div>

              <div className="flex min-h-24 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_20px_rgba(2,6,23,0.38)] backdrop-blur-xl">
                <div>
                  <div className="flex items-center justify-center gap-2">
                    <svg viewBox="0 0 24 24" className="h-9 w-9 shrink-0 text-zinc-300" fill="none" aria-hidden="true">
                      <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" />
                      <circle cx="12" cy="10" r="2.4" fill="currentColor" />
                    </svg>
                    <Image
                      src={EVENT_LOGO_URL}
                      alt="Fieldhouse Polaris logo"
                      width={336}
                      height={56}
                      priority
                      className="h-14 w-auto object-contain"
                    />
                  </div>
                  <p className="mt-1 text-sm font-bold text-white">{EVENT_VENUE}</p>
                  <p className="mt-0.5 text-sm text-zinc-300">{EVENT_ADDRESS_LINE1}</p>
                  <p className="text-sm text-zinc-300">{EVENT_ADDRESS_LINE2}</p>
                  <div className="mt-2 flex items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-sky-300 transition hover:bg-sky-500/20"
                    >
                      Google Maps
                    </a>
                    <a
                      href={APPLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-sky-300 transition hover:bg-sky-500/20"
                    >
                      Apple Maps
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <form onSubmit={onSubmit} className="mt-8 space-y-6">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_30px_rgba(2,6,23,0.42)] backdrop-blur-xl">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-zinc-200">Full Name</span>
                  <input
                    className="field"
                    value={form.fullName}
                    onChange={(event) => setField("fullName", event.target.value)}
                    required
                    placeholder="Enter full name"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-zinc-200">Email</span>
                  <input
                    className="field"
                    type="email"
                    value={form.email}
                    onChange={(event) => setField("email", event.target.value)}
                    required
                    placeholder="Enter email"
                  />
                </label>
              </div>

              <div className="h-px bg-zinc-800" />

              <p className="text-sm font-semibold text-zinc-200">Who attends?</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-zinc-200">Adults</span>
                  <div className="flex h-11 items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md">
                    <button
                      type="button"
                      aria-label="Decrease adults"
                      onClick={() => updateCount("adultsCount", -1)}
                      className="h-8 w-8 cursor-pointer rounded-lg border border-zinc-600 text-lg font-bold text-zinc-100 transition hover:bg-zinc-800"
                    >
                      -
                    </button>
                    <span className="text-xl font-bold text-zinc-100">{adults}</span>
                    <button
                      type="button"
                      aria-label="Increase adults"
                      onClick={() => updateCount("adultsCount", 1)}
                      className="h-8 w-8 cursor-pointer rounded-lg border border-zinc-600 text-lg font-bold text-zinc-100 transition hover:bg-zinc-800"
                    >
                      +
                    </button>
                  </div>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-zinc-200">Kids</span>
                  <div className="flex h-11 items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md">
                    <button
                      type="button"
                      aria-label="Decrease kids"
                      onClick={() => updateCount("kidsCount", -1)}
                      className="h-8 w-8 cursor-pointer rounded-lg border border-zinc-600 text-lg font-bold text-zinc-100 transition hover:bg-zinc-800"
                    >
                      -
                    </button>
                    <span className="text-xl font-bold text-zinc-100">{kids}</span>
                    <button
                      type="button"
                      aria-label="Increase kids"
                      onClick={() => updateCount("kidsCount", 1)}
                      className="h-8 w-8 cursor-pointer rounded-lg border border-zinc-600 text-lg font-bold text-zinc-100 transition hover:bg-zinc-800"
                    >
                      +
                    </button>
                  </div>
                </label>
              </div>

              <div className="relative h-56 rounded-xl border border-zinc-800 bg-black p-2 sm:h-56">
                <PartyPreview adultsCount={adults} kidsCount={kids} />
              </div>
            </div>

            <p className="text-xs text-zinc-400">
              Who attends: Adults {adults}, Kids {kids}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={!canSubmit || isSubmitting}
                className="cursor-pointer rounded-full border border-zinc-500 bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Submit RSVP"}
              </button>

              {serverError ? <p className="text-sm text-rose-400">{serverError}</p> : null}
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

type PartyPreviewProps = {
  adultsCount: number;
  kidsCount: number;
};

function PartyPreview({ adultsCount, kidsCount }: PartyPreviewProps) {
  const cappedAdults = Math.min(adultsCount, 8);
  const cappedKids = Math.min(kidsCount, 8);
  const kidsOnSecondLine = adultsCount === 2 && kidsCount > 0;
  const centerX = 350;
  const adultSpacing = 80;
  const kidSpacing = 64;
  const adultStartX = centerX - ((cappedAdults - 1) * adultSpacing) / 2;
  const kidStartX = centerX - ((cappedKids - 1) * kidSpacing) / 2;
  const adultOutfit = ["adultBlue1", "adultBlue2", "adultBlue3", "adultBlue4"];
  const adultSkin = ["#f5d0a6", "#e7b98f", "#d8a178", "#f2c9a3"];
  const adultHair = ["#1f2937", "#111827", "#27272a", "#374151"];
  const kidOutfit = ["kidTone1", "kidTone2", "kidTone3", "kidTone4", "kidTone5"];
  const kidSkin = ["#f7d2aa", "#e7b98f", "#d79f75", "#f0c79a"];
  const kidHair = ["#1f2937", "#3f3f46", "#7c2d12", "#0f172a"];

  return (
    <svg
      key={`${cappedAdults}-${cappedKids}`}
      viewBox="0 0 700 260"
      className="image-fade h-full w-full"
      role="img"
      aria-label="Cartoon attendee preview"
    >
      <defs>
        <linearGradient id="partyBg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#0f0f12" />
          <stop offset="100%" stopColor="#000000" />
        </linearGradient>
        <radialGradient id="spotLight" cx="50%" cy="48%" r="68%">
          <stop offset="0%" stopColor="#a1a1aa" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#3f3f46" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="adultBlue1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="adultBlue2" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="adultBlue3" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id="adultBlue4" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
        <linearGradient id="kidTone1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="kidTone2" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="kidTone3" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
        <linearGradient id="kidTone4" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#a3e635" />
          <stop offset="100%" stopColor="#4d7c0f" />
        </linearGradient>
        <linearGradient id="kidTone5" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="700" height="260" fill="url(#partyBg)" rx="18" />
      <ellipse cx="350" cy="122" rx="315" ry="128" fill="url(#spotLight)" />

      {Array.from({ length: cappedAdults }).map((_, index) => {
        const x = adultStartX + index * adultSpacing;
        const tone = adultOutfit[index % adultOutfit.length];
        const skin = adultSkin[index % adultSkin.length];
        const hair = adultHair[index % adultHair.length];
        const hairStyle = index % 4;
        return (
          <g
            key={`adult-${index}`}
            style={{
              animation: "floatUp 3.2s ease-in-out infinite",
              animationDelay: `${index * 0.12}s`,
            }}
          >
            <ellipse cx={x} cy={195} rx={23} ry={6.5} fill="#3f3f46" opacity="0.42" />
            <ellipse cx={x} cy={82} rx={12.5} ry={14.5} fill={skin} />
            {hairStyle === 0 ? (
              <>
                <path d={`M${x - 12} 79 Q${x} 59 ${x + 12} 79 L${x + 11} 73 Q${x} 56 ${x - 11} 73 Z`} fill={hair} />
                <path d={`M${x - 2} 67 Q${x + 4} 71 ${x + 6} 79`} stroke="#f3f4f6" strokeWidth="1" opacity="0.55" fill="none" />
              </>
            ) : hairStyle === 1 ? (
              <>
                <path d={`M${x - 12} 79 Q${x} 58 ${x + 12} 79 L${x + 10} 72 Q${x} 56 ${x - 10} 72 Z`} fill={hair} />
                <ellipse cx={x} cy={66} rx={4.8} ry={4.2} fill={hair} />
                <path d={`M${x - 6} 66 Q${x} 60 ${x + 6} 66`} fill="none" stroke="#111827" strokeWidth="1" opacity="0.7" />
              </>
            ) : hairStyle === 2 ? (
              <>
                <path d={`M${x - 12} 79 Q${x} 60 ${x + 12} 79 L${x + 11} 74 Q${x} 58 ${x - 11} 74 Z`} fill={hair} />
                <circle cx={x + 10} cy={73} r={3.3} fill={hair} />
                <path d={`M${x + 9} 75 Q${x + 16} 84 ${x + 9} 90`} fill="none" stroke={hair} strokeWidth="2.1" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d={`M${x - 12} 79 Q${x} 59 ${x + 12} 79 L${x + 11} 73 Q${x} 56 ${x - 11} 73 Z`} fill={hair} />
                <path d={`M${x - 12} 82 Q${x} 74 ${x + 12} 82`} fill="none" stroke="#0f172a" strokeWidth="1.3" opacity="0.65" />
              </>
            )}
            <ellipse cx={x - 4.3} cy={82} rx={1.1} ry={1.4} fill="#111827" />
            <ellipse cx={x + 4.3} cy={82} rx={1.1} ry={1.4} fill="#111827" />
            <path d={`M${x - 2.2} 86 Q${x} 87.2 ${x + 2.2} 86`} stroke="#7c2d12" strokeWidth="0.9" fill="none" />
            <rect x={x - 3.1} y={95} width={6.2} height={6.5} rx={2} fill={skin} />
            <path d={`M${x - 17} 106 Q${x} 94 ${x + 17} 106 L${x + 14} 156 Q${x} 165 ${x - 14} 156 Z`} fill={`url(#${tone})`} />
            <path d={`M${x - 8} 109 L${x + 8} 109 L${x} 120 Z`} fill="#e2e8f0" opacity="0.42" />
            <rect x={x - 24} y={113} width={8.4} height={28} rx={4.5} fill={skin} />
            <rect x={x + 15.6} y={113} width={8.4} height={28} rx={4.5} fill={skin} />
            <circle cx={x - 20} cy={141.5} r={2.2} fill={skin} />
            <circle cx={x + 20} cy={141.5} r={2.2} fill={skin} />
            <rect x={x - 10} y={156} width={8.3} height={25} rx={4.2} fill="#e2e8f0" />
            <rect x={x + 1.7} y={156} width={8.3} height={25} rx={4.2} fill="#e2e8f0" />
            <rect x={x - 10.3} y={180} width={8.8} height={2.8} rx={1.4} fill="#cbd5e1" />
            <rect x={x + 1.5} y={180} width={8.8} height={2.8} rx={1.4} fill="#cbd5e1" />
          </g>
        );
      })}

      {Array.from({ length: cappedKids }).map((_, index) => {
        const x = kidStartX + index * kidSpacing;
        const tone = kidOutfit[index % kidOutfit.length];
        const skin = kidSkin[index % kidSkin.length];
        const hair = kidHair[index % kidHair.length];
        const hairStyle = index % 4;
        const kidHeadY = kidsOnSecondLine ? 204 : 140;
        const kidBodyTopY = kidsOnSecondLine ? 218 : 154;
        const kidFeetY = kidsOnSecondLine ? 238.5 : 174.5;
        const kidShadowY = kidsOnSecondLine ? 244 : 179;
        return (
          <g
            key={`kid-${index}`}
            style={{
              animation: "kidBounce 2.3s ease-in-out infinite",
              animationDelay: `${index * 0.15}s`,
            }}
          >
            <ellipse cx={x} cy={kidShadowY} rx={15.5} ry={5.3} fill="#713f12" opacity="0.42" />
            <ellipse cx={x} cy={kidHeadY} rx={9.8} ry={10.8} fill={skin} />
            {hairStyle === 0 ? (
              <>
                <path d={`M${x - 9} ${kidHeadY - 1} Q${x} ${kidHeadY - 12} ${x + 9} ${kidHeadY - 1} L${x + 8} ${kidHeadY - 6} Q${x} ${kidHeadY - 13} ${x - 8} ${kidHeadY - 6} Z`} fill={hair} opacity="0.92" />
                <circle cx={x - 10} cy={kidHeadY - 3} r={2.3} fill={hair} />
                <circle cx={x + 10} cy={kidHeadY - 3} r={2.3} fill={hair} />
              </>
            ) : hairStyle === 1 ? (
              <>
                <path d={`M${x - 9} ${kidHeadY - 1} Q${x} ${kidHeadY - 13} ${x + 9} ${kidHeadY - 1} L${x + 8} ${kidHeadY - 6} Q${x} ${kidHeadY - 15} ${x - 8} ${kidHeadY - 6} Z`} fill={hair} opacity="0.92" />
                <path d={`M${x - 2} ${kidHeadY - 9} Q${x + 2} ${kidHeadY - 7} ${x + 3} ${kidHeadY - 2}`} stroke="#f3f4f6" strokeWidth="0.7" opacity="0.6" fill="none" />
              </>
            ) : hairStyle === 2 ? (
              <>
                <path d={`M${x - 9} ${kidHeadY - 1} Q${x} ${kidHeadY - 12} ${x + 9} ${kidHeadY - 1} L${x + 8} ${kidHeadY - 6} Q${x} ${kidHeadY - 13} ${x - 8} ${kidHeadY - 6} Z`} fill={hair} opacity="0.92" />
                <ellipse cx={x} cy={kidHeadY - 10} rx={3.2} ry={2.7} fill={hair} />
              </>
            ) : (
              <>
                <path d={`M${x - 9} ${kidHeadY - 1} Q${x} ${kidHeadY - 13} ${x + 9} ${kidHeadY - 1} L${x + 8} ${kidHeadY - 6} Q${x} ${kidHeadY - 14} ${x - 8} ${kidHeadY - 6} Z`} fill={hair} opacity="0.92" />
                <path d={`M${x - 10} ${kidHeadY} Q${x} ${kidHeadY - 3} ${x + 10} ${kidHeadY}`} stroke="#111827" strokeWidth="0.9" opacity="0.65" fill="none" />
                <path d={`M${x - 7} ${kidHeadY + 2} Q${x - 6} ${kidHeadY + 12} ${x - 4} ${kidHeadY + 16}`} stroke={hair} strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d={`M${x + 7} ${kidHeadY + 2} Q${x + 6} ${kidHeadY + 12} ${x + 4} ${kidHeadY + 16}`} stroke={hair} strokeWidth="2" strokeLinecap="round" fill="none" />
              </>
            )}
            <ellipse cx={x - 3.3} cy={kidHeadY} rx={0.9} ry={1.1} fill="#111827" />
            <ellipse cx={x + 3.3} cy={kidHeadY} rx={0.9} ry={1.1} fill="#111827" />
            <path d={`M${x - 1.8} ${kidHeadY + 4} Q${x} ${kidHeadY + 5} ${x + 1.8} ${kidHeadY + 4}`} stroke="#7c2d12" strokeWidth="0.8" fill="none" />
            <rect x={x - 2.6} y={kidHeadY + 8} width={5.2} height={4.8} rx={1.8} fill={skin} />
            <path d={`M${x - 9} ${kidBodyTopY} Q${x} ${kidBodyTopY - 8} ${x + 9} ${kidBodyTopY} L${x + 8} ${kidFeetY + 0.5} Q${x} ${kidFeetY + 4.5} ${x - 8} ${kidFeetY + 0.5} Z`} fill={`url(#${tone})`} />
            <rect x={x - 12} y={kidBodyTopY + 5} width={4.9} height={13} rx={3} fill={skin} />
            <rect x={x + 7.1} y={kidBodyTopY + 5} width={4.9} height={13} rx={3} fill={skin} />
            <circle cx={x - 9.4} cy={kidBodyTopY + 19.4} r={1.8} fill={skin} />
            <circle cx={x + 9.4} cy={kidBodyTopY + 19.4} r={1.8} fill={skin} />
            <rect x={x - 6.6} y={kidFeetY} width={4.8} height={4.6} rx={1.8} fill="#f3f4f6" />
            <rect x={x + 1.8} y={kidFeetY} width={4.8} height={4.6} rx={1.8} fill="#f3f4f6" />
          </g>
        );
      })}

      {adultsCount > 8 ? (
        <text x="646" y="76" textAnchor="end" fill="#d4d4d8" fontSize="17" fontWeight="700">
          +{adultsCount - 8}
        </text>
      ) : null}

      {kidsCount > 8 ? (
        <text
          x="646"
          y={kidsOnSecondLine ? "212" : "152"}
          textAnchor="end"
          fill="#fde68a"
          fontSize="17"
          fontWeight="700"
        >
          +{kidsCount - 8}
        </text>
      ) : null}

    </svg>
  );
}

function clampCount(value: string) {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) {
    return 0;
  }
  return Math.max(0, Math.min(20, parsed));
}
