"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { EMAILS, FORMS_URL, asset } from "@/lib/constants";
import Turnstile from "./Turnstile";
import { BUTTON_DARK, EYEBROW, H2 } from "./ui";

const FIELD =
  "mt-2 block min-h-12 w-full rounded-lg border border-brass/35 bg-cream px-4 text-[16px] text-espresso placeholder:text-taupe/60 focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/25";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [problem, setProblem] = useState("");
  const [token, setToken] = useState("");
  const [round, setRound] = useState(0);
  const opened = useRef(0);

  useEffect(() => {
    opened.current = Date.now();
  }, []);

  function fail(message: string) {
    setProblem(message);
    setState("error");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return fail("The check that you are a person hasn't finished. Please wait a moment and try again.");
    setState("sending");
    const body = new FormData(event.currentTarget);
    body.append("token", token);
    body.append("started", String(Date.now() - opened.current));
    try {
      const response = await fetch(`${FORMS_URL}/spear`, { method: "POST", body });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) return setState("sent");
      fail(result.error ?? "That didn't send. Please try again in a moment.");
    } catch {
      fail("We couldn't reach our server. Check your connection and try again.");
    }
    setRound((n) => n + 1);
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto mt-24 max-w-6xl scroll-mt-20 px-5 md:mt-32 md:px-8">
      <div className="grid gap-10 rounded-2xl border border-line bg-cream p-7 md:grid-cols-[1fr_1.2fr] md:p-12">
        <div data-reveal="">
          <p className={EYEBROW}>Contact us</p>
          <h2 id="contact-title" className={`mt-4 ${H2}`}>
            Tell us about your property.
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-taupe">
            Ask about the launch, pricing, the modules you&apos;d need or moving over from your current system. We reply within two working days.
          </p>
          <p className="mt-4 text-[17px]">
            <a href={`mailto:${EMAILS.enquiries}`} className="font-semibold underline decoration-brass underline-offset-4 hover:decoration-espresso">
              {EMAILS.enquiries}
            </a>
          </p>
        </div>
        {state === "sent" ? (
          <div role="status" className="flex flex-col justify-center rounded-xl bg-sage/10 p-8">
            <p className="text-[20px] font-semibold">Thank you. We&apos;ll be in touch within two working days.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
            <label className="text-[14px] font-semibold">
              Your name
              <input name="name" required autoComplete="name" className={FIELD} />
            </label>
            <label className="text-[14px] font-semibold">
              Work email
              <input name="email" type="email" required autoComplete="email" className={FIELD} />
            </label>
            <label className="text-[14px] font-semibold">
              Property name
              <input name="property" required autoComplete="organization" className={FIELD} />
            </label>
            <label className="text-[14px] font-semibold">
              Your property is
              <select name="type" required defaultValue="" className={FIELD}>
                <option value="" disabled>
                  Choose one
                </option>
                <option>A hotel with a restaurant</option>
                <option>A hotel</option>
                <option>A restaurant, cafe or bar</option>
              </select>
            </label>
            <label className="text-[14px] font-semibold sm:col-span-2">
              How can we help? <span className="font-normal text-taupe">(optional)</span>
              <textarea name="message" rows={3} className={`${FIELD} py-3`} />
            </label>
            {/* A trap for bots: people never see it, so anything typed here marks the message as spam. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <p className="text-[13px] leading-snug text-taupe sm:col-span-2">
              We use your details only to reply to you. See our{" "}
              <a href={asset("/privacy/")} className="font-semibold underline decoration-brass underline-offset-4 hover:text-espresso">
                Privacy Policy
              </a>
              .
            </p>
            <Turnstile onToken={setToken} round={round} className="sm:col-span-2 empty:hidden" />
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
              <button type="submit" disabled={state === "sending"} className={`${BUTTON_DARK} disabled:opacity-60`}>
                {state === "sending" ? "Sending…" : "Send message"}
              </button>
              {state === "error" ? (
                <p role="alert" className="text-[14px] text-alert">
                  {problem}
                </p>
              ) : null}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
