import type { Metadata } from "next";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Intro Skipper handles browser extension settings and voluntarily submitted feedback.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="policy-page">
      <Link href="/" className="back-link">
        <ArrowLeftIcon aria-hidden="true" /> Back to home
      </Link>
      <h1>Privacy policy</h1>
      <p>
        Intro Skipper is designed to keep streaming simple and private. This
        policy covers the browser extension and its feedback website.
      </p>
      <section>
        <h2>Browser extension</h2>
        <p>
          Intro Skipper looks for supported skip buttons in streaming pages and
          activates them in your browser. It does not collect your viewing
          history, personal information, or usage analytics. Your settings are
          stored using the browser&apos;s extension storage and may sync through
          your browser account. Service icons are retrieved from Google&apos;s
          favicon service.
        </p>
      </section>
      <section>
        <h2>Feedback you send</h2>
        <p>
          If you choose to send feedback, we receive the name, optional email,
          category, and message you provide. This information is used to
          understand your feedback and reply when you request follow-up. It is
          delivered to the developer&apos;s inbox through an email provider.
        </p>
      </section>
      <section>
        <h2>Spam prevention</h2>
        <p>
          The feedback form uses Cloudflare Turnstile to verify submissions.
          Cloudflare processes verification-related information according to its{" "}
          <a
            href="https://www.cloudflare.com/privacypolicy/"
            target="_blank"
            rel="noreferrer"
          >
            privacy policy
          </a>
          .
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          If you have a question about privacy or want to request removal of
          your feedback, please use the{" "}
          <Link href="/feedback">feedback form</Link>.
        </p>
      </section>
    </main>
  );
}
