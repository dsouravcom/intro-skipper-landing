import {
  ArrowDownTrayIcon,
  ArrowUpRightIcon,
  ChatBubbleLeftIcon,
  CodeBracketIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";

export const githubUrl = "https://github.com/dsouravcom/intro-skipper-ext";

export const browsers = [
  {
    name: "Chrome",
    icon: "Chrome.svg",
    url: "https://chromewebstore.google.com/detail/cdmmdficgnfnennlmjieepedoamgppgk",
    store: "Chrome Web Store",
  },
  {
    name: "Firefox",
    icon: "Firefox.svg",
    url: "https://addons.mozilla.org/en-US/firefox/addon/universal-intro-skipper/",
    store: "Firefox Add-ons",
  },
  {
    name: "Edge",
    icon: "Edge.svg",
    url: "https://chromewebstore.google.com/detail/cdmmdficgnfnennlmjieepedoamgppgk",
    store: "Chrome Web Store",
  },
];

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Intro Skipper home">
      <Image src="/brand/intro-skipper.png" width={42} height={42} alt="" />
      <span>Intro Skipper</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/#features">Features</Link>
          <Link href="/#services">Platforms</Link>
          <Link href="/feedback" className="nav-feedback">
            <ChatBubbleLeftIcon aria-hidden="true" /> Feedback
          </Link>
        </nav>
        <div className="header-actions">
          <a
            className="source-link"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="View source code on GitHub"
          >
            <CodeBracketIcon aria-hidden="true" />
          </a>
          <Link className="nav-download" href="/#download">
            <ArrowDownTrayIcon aria-hidden="true" />
            <span>Download</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-intro">
            <Brand />
            <p>
              Free, open-source auto-skipping for the streaming services you
              already watch.
            </p>
            <a
              className="footer-support"
              href="https://ko-fi.com/souravdotdev"
              target="_blank"
              rel="noreferrer"
            >
              <HeartIcon aria-hidden="true" /> Support the project
              <ArrowUpRightIcon aria-hidden="true" />
            </a>
          </div>
          <nav className="footer-group" aria-label="Extension links">
            <h2>Extension</h2>
            <Link href="/#features">How it works</Link>
            <Link href="/#services">Supported platforms</Link>
            <Link href="/#download">Downloads</Link>
          </nav>
          <nav className="footer-group" aria-label="Project links">
            <h2>Project</h2>
            <Link href="/feedback">Send feedback</Link>
            <Link href="/privacy">Privacy policy</Link>
            <a href={githubUrl} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRightIcon aria-hidden="true" />
            </a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© Intro Skipper</span>
          <span>
            Built by{" "}
            <a href="https://sourav.dev" target="_blank" rel="noreferrer">
              Sourav <ArrowUpRightIcon aria-hidden="true" />
            </a>
          </span>
          <Link href="/" className="footer-home">
            Back to home <ArrowUpRightIcon aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
