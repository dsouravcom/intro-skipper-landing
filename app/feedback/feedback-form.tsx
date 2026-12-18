"use client";

import { PaperAirplaneIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { feedbackCategories } from "./categories";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Turnstile = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme: "light";
      size: "flexible" | "compact";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
      "timeout-callback": () => void;
    },
  ) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

function getTurnstile() {
  return (window as Window & { turnstile?: Turnstile }).turnstile;
}

export function FeedbackForm() {
  const captchaContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const submitting = useRef(false);
  const [scriptReady, setScriptReady] = useState(false);
  const [captchaMessage, setCaptchaMessage] = useState("");
  const [token, setToken] = useState("");
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!siteKey || !scriptReady || !captchaContainer.current) return;
    const turnstile = getTurnstile();
    if (!turnstile) return;

    function challengeFailed() {
      setToken("");
      setCaptchaMessage(
        "Verification could not be completed. Please retry the challenge.",
      );
    }

    try {
      widgetId.current = turnstile.render(captchaContainer.current, {
        sitekey: siteKey,
        action: "feedback",
        theme: "light",
        size:
          captchaContainer.current.clientWidth < 300 ? "compact" : "flexible",
        callback: (newToken) => {
          setToken(newToken);
          setCaptchaMessage("");
        },
        "expired-callback": () => {
          setToken("");
          setCaptchaMessage("Verification expired. Please complete it again.");
          if (widgetId.current !== null) turnstile.reset(widgetId.current);
        },
        "error-callback": challengeFailed,
        "timeout-callback": challengeFailed,
      });
    } catch {
      challengeFailed();
    }

    return () => {
      if (widgetId.current !== null) turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [scriptReady]);

  function resetChallenge() {
    setToken("");
    const turnstile = getTurnstile();
    if (widgetId.current !== null && turnstile)
      turnstile.reset(widgetId.current);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || !token) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    submitting.current = true;
    setPending(true);
    setFormError("");
    setSuccess("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          category: data.get("category"),
          message: data.get("message"),
          token,
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        setFormError(
          typeof result?.error === "string"
            ? result.error
            : "Unable to send feedback. Please try again.",
        );
        return;
      }
      form.reset();
      setSuccess("Thank you! Your feedback has been sent successfully.");
    } catch {
      setFormError("Unable to send feedback right now. Please try again.");
    } finally {
      resetChallenge();
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit} aria-busy={pending}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            placeholder="e.g. Alex"
            autoComplete="name"
            required
            maxLength={100}
          />
        </div>
        <div className="form-field">
          <label htmlFor="email">
            Email <span className="field-optional">(optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            maxLength={254}
            aria-describedby="email-help"
          />
          <p className="field-help" id="email-help">
            If you&apos;d like me to follow up, leave your email.
          </p>
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="category">Category</label>
        <select id="category" name="category" required defaultValue="">
          <option value="" disabled>
            Select a category
          </option>
          {feedbackCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="message">Your message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          placeholder="Tell me what happened, what you'd like to see, or how I can improve Intro Skipper."
        />
      </div>
      {siteKey ? (
        <div>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={() => setScriptReady(true)}
            onError={() =>
              setCaptchaMessage(
                "Verification could not load. Refresh the page to try again.",
              )
            }
          />
          {!scriptReady && !captchaMessage && (
            <p className="captcha-loading" role="status">
              <ShieldCheckIcon aria-hidden="true" /> Loading verification…
            </p>
          )}
          <div
            className="captcha-widget"
            ref={captchaContainer}
            hidden={!scriptReady}
          />
          {captchaMessage && (
            <p className="captcha-message" role="alert">
              {captchaMessage}
            </p>
          )}
        </div>
      ) : (
        <p className="form-error" role="status">
          Feedback is temporarily unavailable. Please use GitHub or try again
          later.
        </p>
      )}
      <div className="form-error" role="alert">
        {formError}
      </div>
      <div className="form-success" role="status">
        {success}
      </div>
      <button
        className="button button-primary form-submit"
        type="submit"
        disabled={pending || !token}
      >
        {pending ? "Sending…" : "Send feedback"}
        {!pending && <PaperAirplaneIcon aria-hidden="true" />}
      </button>
      <p className="form-privacy">
        Your message will be emailed to the developer. Cloudflare verifies
        submissions to prevent spam. <Link href="/privacy">Privacy policy</Link>
      </p>
    </form>
  );
}
