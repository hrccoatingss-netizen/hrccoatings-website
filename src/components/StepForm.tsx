"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { submitEstimateForm } from "@/app/actions/submit-form";

const PHONE_DISPLAY = "(619) 289-3908";

// Values match the options on /go so the CRM and lead alerts read the same.
const SERVICES = [
  { label: "Kitchen cabinets", value: "Cabinet Refinishing" },
  { label: "Inside of my house", value: "Interior Painting" },
  { label: "Outside of my house", value: "Exterior Painting" },
  { label: "More than one", value: "More than one of these" },
];

const TIMELINES = [
  { label: "As soon as possible", value: "As soon as possible" },
  { label: "In the next 30 days", value: "Within 30 days" },
  { label: "In 1 to 2 months", value: "1 to 2 months" },
  { label: "Just want a price", value: "Just getting a price for now" },
];

// Same time windows as the HRC Meta lead form. "Right now" is left out on
// purpose: Junior calls leads back, so the form never promises an instant call.
const CALL_TIMES = [
  { label: "Morning", hint: "9am to 12pm", value: "Morning (9am-12pm)" },
  { label: "Afternoon", hint: "12pm to 4pm", value: "Afternoon (12pm-4pm)" },
  { label: "Evening", hint: "4pm to 7pm", value: "Evening (4pm-7pm)" },
  { label: "Any time works", value: "Any time" },
];

const NEXT_STEPS = [
  "We call you and ask about your project.",
  "We come out, look at it and measure.",
  "You get a real price. No pressure.",
];

const STEPS = 4;

const displayFont = "font-[family-name:var(--font-display)]";
const inputCls =
  "w-full rounded-2xl border-2 border-[#0B2C75]/20 bg-white px-5 py-4 text-[18px] font-medium text-[#0B2C75] placeholder-[#0B2C75]/45 outline-none transition-colors focus:border-[#0B2C75]";

function Choices({
  options,
  selected,
  onPick,
}: {
  options: { label: string; hint?: string; value: string }[];
  selected: string;
  onPick: (value: string) => void;
}) {
  return (
    <div className="mt-7 grid gap-3">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onPick(o.value)}
          aria-pressed={selected === o.value}
          className={`min-h-[68px] w-full rounded-2xl border-2 px-5 text-left text-[19px] font-semibold text-[#0B2C75] transition-colors active:bg-[#0B2C75] active:text-white ${
            selected === o.value
              ? "border-[#0B2C75] bg-[#0B2C75]/[0.06]"
              : "border-[#0B2C75]/20 bg-white"
          }`}
        >
          {o.label}
          {o.hint && (
            <span className="ml-2 text-[16px] font-medium opacity-70">{o.hint}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export default function StepForm({
  source,
  message,
}: {
  source: string;
  message: string;
}) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [timeline, setTimeline] = useState("");
  const [bestTime, setBestTime] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Move focus to the new question so screen readers announce it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [step, done]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const fd = new FormData(e.currentTarget);
    const full = String(fd.get("fullName") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const digits = phone.replace(/\D/g, "").replace(/^1/, "");

    if (!full) return setError("Please add your name.");
    if (digits.length !== 10)
      return setError("Please check the phone number. It should be 10 digits.");

    const [firstName, ...rest] = full.split(/\s+/);
    setSending(true);
    try {
      const res = await submitEstimateForm({
        firstName,
        lastName: rest.join(" "),
        phone,
        email: "",
        service,
        timeline,
        bestTime,
        message,
        source,
      });
      if (res?.success) setDone(true);
      else setError(`That didn't go through. Please tap the button again, or text ${PHONE_DISPLAY}.`);
    } catch {
      setError(`That didn't go through. Please tap the button again, or text ${PHONE_DISPLAY}.`);
    } finally {
      setSending(false);
    }
  }

  const headingCls = `${displayFont} text-[34px] leading-[1.05] tracking-[-0.02em] text-[#0B2C75] outline-none`;

  return (
    <main className="flex min-h-[100dvh] flex-col bg-white text-[#0B2C75] antialiased">
      <div className="mx-auto w-full max-w-[460px] flex-1 px-6 pb-8 pt-5">
        <Image
          src="/images/hrc-logo.png"
          alt="HRCCoatings"
          width={440}
          height={220}
          priority
          className="mx-auto h-auto w-[150px]"
        />

        {done ? (
          <div className="pt-10 text-center">
            <h1 ref={heading} tabIndex={-1} className={headingCls}>
              Got it. Talk soon.
            </h1>
            <p className="mt-4 text-[18px] leading-relaxed text-[#0B2C75]/80">
              {bestTime === "Any time" || !bestTime
                ? "We'll call you soon"
                : `We'll call you in the ${bestTime.split(" ")[0].toLowerCase()}`}{" "}
              from {PHONE_DISPLAY}. Save the number so you know it&apos;s us.
            </p>
            <h2 className="mt-10 text-left text-[18px] font-bold">What happens next</h2>
            <ol className="mt-3 grid gap-3 text-left">
              {NEXT_STEPS.map((text, i) => (
                <li
                  key={text}
                  className="flex items-center gap-4 rounded-2xl border-2 border-[#0B2C75]/15 px-4 py-4 text-[17px] font-medium"
                >
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#0B2C75] font-bold text-white">
                    {i + 1}
                  </span>
                  {text}
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <>
            <div
              className="mt-5 flex gap-2"
              role="img"
              aria-label={`Question ${step} of ${STEPS}`}
            >
              {Array.from({ length: STEPS }, (_, i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-full ${
                    i < step ? "bg-[#FF6933]" : "bg-[#0B2C75]/12"
                  }`}
                />
              ))}
            </div>

            <div className="mt-8">
              {step === 1 && (
                <>
                  <h1 ref={heading} tabIndex={-1} className={headingCls}>
                    What do you want painted?
                  </h1>
                  <Choices
                    options={SERVICES}
                    selected={service}
                    onPick={(v) => {
                      setService(v);
                      setStep(2);
                    }}
                  />
                </>
              )}

              {step === 2 && (
                <>
                  <h1 ref={heading} tabIndex={-1} className={headingCls}>
                    How soon?
                  </h1>
                  <Choices
                    options={TIMELINES}
                    selected={timeline}
                    onPick={(v) => {
                      setTimeline(v);
                      setStep(3);
                    }}
                  />
                </>
              )}

              {step === 3 && (
                <>
                  <h1 ref={heading} tabIndex={-1} className={headingCls}>
                    When&apos;s the best time to call you?
                  </h1>
                  <Choices
                    options={CALL_TIMES}
                    selected={bestTime}
                    onPick={(v) => {
                      setBestTime(v);
                      setStep(4);
                    }}
                  />
                </>
              )}

              {step === 4 && (
                <form onSubmit={handleSubmit} noValidate>
                  <h1 ref={heading} tabIndex={-1} className={headingCls}>
                    Last step. Who do we call?
                  </h1>
                  <label htmlFor="fullName" className="mb-2 mt-7 block text-[16px] font-semibold">
                    Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    className={inputCls}
                  />
                  <label htmlFor="phone" className="mb-2 mt-5 block text-[16px] font-semibold">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={inputCls}
                  />
                  {error && (
                    <p role="alert" className="mt-4 text-[16px] font-semibold text-[#DB143C]">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className={`${displayFont} mt-6 w-full rounded-2xl bg-[#FF6933] px-6 py-5 text-[20px] text-[#0B1B45] transition-colors active:bg-[#e55a26] disabled:opacity-60`}
                  >
                    {sending ? "Sending..." : "Get my free quote"}
                  </button>
                  <p className="mt-4 text-[13px] leading-relaxed text-[#0B2C75]/70">
                    By submitting you agree to be contacted about your project by
                    phone or text. Message rates may apply.
                  </p>
                </form>
              )}

              {step > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setStep(step - 1);
                  }}
                  className="mt-4 min-h-[44px] text-[16px] font-semibold text-[#0B2C75]/75 underline underline-offset-4"
                >
                  Back
                </button>
              )}
            </div>
          </>
        )}
      </div>

      <div className="bg-[#0B2C75] px-6 py-5 text-center text-white">
        <p className="text-[14px] text-white/80">
          Licensed, bonded and insured. CSLB #1158346
        </p>
      </div>
    </main>
  );
}
