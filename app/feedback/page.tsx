import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import type { Metadata } from "next";
import Link from "next/link";
import { githubUrl } from "../site-shell";
import { FeedbackForm } from "./feedback-form";

export const metadata: Metadata = {
  title: "Feedback",
  description:
    "Report an issue, suggest a streaming platform, or share your experience with Intro Skipper.",
  alternates: { canonical: "/feedback" },
};

export default function FeedbackPage() {
  return (
    <main id="main-content" className="feedback-main">
      <div className="container feedback-layout">
        <section className="feedback-intro">
          <Link className="back-link" href="/">
            <ArrowLeftIcon aria-hidden="true" /> Back to home
          </Link>
          <h1>Feedback</h1>
          <p>
            Tell me what you would like to see in the next version of Intro
            Skipper, or report something that isn&apos;t working.
          </p>
        </section>
        <section className="feedback-card" aria-label="Feedback form">
          <h2>Send a message</h2>
          <p className="form-description">
            Your feedback goes directly to the developer.
          </p>
          <FeedbackForm />
        </section>
        <aside className="feedback-aside">
          <CodeBracketIcon aria-hidden="true" />
          <div>
            <strong>Public issue tracker</strong>
            <p>
              Bug reports and feature suggestions can also be submitted on
              GitHub.
            </p>
            <a
              className="text-link"
              href={githubUrl + "/issues"}
              target="_blank"
              rel="noreferrer"
            >
              Open GitHub issues <ArrowUpRightIcon aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
