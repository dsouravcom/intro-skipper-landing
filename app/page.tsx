import {
  AdjustmentsHorizontalIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BoltIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { browsers, githubUrl } from "./site-shell";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const platforms = [
  {
    name: "Netflix",
    icon: "netflix_logo.svg",
    description: "Intros",
  },
  {
    name: "Crunchyroll",
    icon: "crunchyroll_logo.svg",
    description: "Intros, credits and recaps",
  },
  {
    name: "JioHotstar",
    icon: "jiohotstar.webp",
    description: "Intros",
  },
];

const features = [
  {
    Icon: BoltIcon,
    title: "Automatic detection",
    description:
      "Intro Skipper detects the skip button as soon as it appears and clicks it for you.",
  },
  {
    Icon: AdjustmentsHorizontalIcon,
    title: "Decide what to skip",
    description:
      "Switch auto-skip on or off for each service. On Crunchyroll, control intros, credits and recaps individually.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "Private by design",
    description:
      "Skip detection happens locally in your browser. No account, viewing history collection, or usage analytics.",
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero container">
        <div className="hero-copy">
          <h1>
            Skip the boring,
            <br className="hero-break" />
            <em>watch the story.</em>
          </h1>
          <p className="hero-description">
            Intro Skipper automatically skips the opening sequences of your
            favorite shows. Add it to your browser and get straight to the next
            scene.
          </p>
          <div className="hero-install">
            <a
              className="button button-primary"
              href={browsers[0].url}
              target="_blank"
              rel="noreferrer"
            >
              <Image src="/brand/Chrome.svg" alt="" width={24} height={24} />
              Add to Chrome
              <ArrowUpRightIcon aria-hidden="true" />
            </a>
            <div className="other-browsers">
              {browsers.slice(1).map((browser) => (
                <a
                  className="other-browser"
                  key={browser.name}
                  href={browser.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Install for ${browser.name}`}
                >
                  <Image
                    src={`/brand/${browser.icon}`}
                    alt=""
                    width={25}
                    height={25}
                  />
                  <span>{browser.name}</span>
                </a>
              ))}
            </div>
          </div>
          <p className="hero-note">
            Free to use.{" "}
            <a href={githubUrl} target="_blank" rel="noreferrer">
              Open source <ArrowUpRightIcon aria-hidden="true" />
            </a>
          </p>
        </div>

        <figure className="hero-figure">
          <div className="product-stage">
            <div className="product-screen product-screen-light">
              <Image
                src="/brand/popup-light.png"
                width={640}
                height={468}
                alt="Intro Skipper in light mode on Netflix"
                preload
              />
            </div>
            <div className="product-screen product-screen-dark">
              <Image
                src="/brand/popup-preview.png"
                width={320}
                height={360}
                alt="Intro Skipper in dark mode on Crunchyroll, with separate skip controls"
              />
            </div>
          </div>
          <figcaption>
            Intro Skipper adapts its controls to the streaming site you are on.
          </figcaption>
        </figure>
      </section>

      <section id="services" className="platforms-section">
        <div className="container platforms-wrap">
          <h2>Supported streaming services</h2>
          <ul className="platform-list">
            {platforms.map((platform) => (
              <li className="platform" key={platform.name}>
                <Image
                  src={`/brand/${platform.icon}`}
                  alt=""
                  width={37}
                  height={37}
                />
                <div>
                  <h3>{platform.name}</h3>
                  <p>{platform.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="container features-layout">
          <figure className="settings-figure">
            <div className="settings-stage">
              <Image
                src="/brand/settings-preview.png"
                width={1240}
                height={2000}
                alt="Intro Skipper settings showing controls for Netflix, Crunchyroll and JioHotstar"
              />
            </div>
            <figcaption>The extension&apos;s settings page</figcaption>
          </figure>

          <div className="features-content">
            <h2>
              Built for
              <br />
              uninterrupted viewing.
            </h2>
            <p className="section-description">
              Ready to use from the first episode. Adjust the settings whenever
              you want.
            </p>
            <div className="feature-list">
              {features.map(({ Icon, title, description }) => (
                <article className="feature-item" key={title}>
                  <Icon className="feature-icon" aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
            <Link className="text-link" href="/privacy">
              Read our privacy policy <ArrowRightIcon aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="download" className="download-section">
        <div className="container download-layout">
          <div className="download-copy">
            <h2>Add Intro Skipper to your browser.</h2>
            <p>Choose your browser to install the free extension.</p>
          </div>
          <ul className="download-list">
            {browsers.map((browser) => (
              <li key={browser.name}>
                <a href={browser.url} target="_blank" rel="noreferrer">
                  <Image
                    src={`/brand/${browser.icon}`}
                    alt=""
                    width={37}
                    height={37}
                  />
                  <div>
                    <strong>{browser.name}</strong>
                    <span>{browser.store}</span>
                  </div>
                  <ArrowUpRightIcon
                    className="download-arrow"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="container feedback-strip">
        <p>Have a feature in mind or found an issue?</p>
        <Link className="text-link" href="/feedback">
          Send feedback <ArrowRightIcon aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
