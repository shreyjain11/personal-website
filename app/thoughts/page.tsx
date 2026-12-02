import type { Metadata } from "next";
import Link from "next/link";
import styles from "./thoughts.module.css";

export const metadata: Metadata = {
  title: "Thoughts — Shrey Jain",
  description: "Notes on learning, science, and figuring things out.",
  alternates: { canonical: "https://jainshrey.com/thoughts" },
};

export default function Thoughts() {
  return (
    <main className="page-shell">
      <div>
        <header className={`content-haze collection-header lg-rise ${styles.indexHaze}`}>
          <p className="page-eyebrow">Writing</p>
          <h1 className="page-title">Thoughts</h1>
          <p className="page-lede">
            Reflections on learning, science, and the life I’m living.
          </p>
        </header>

        <ul className={`content-haze entry-list ${styles.indexHaze}`} aria-label="Posts">
          <li className="lg-rise" style={{ animationDelay: "0.12s" }}>
            <Link href="/thoughts/the-seriousness-of-now" className="group entry-link entry-link--work">
              <div className="min-w-0">
                <h2 className="entry-title">
                  <span className="entry-name">The Seriousness of Now</span>
                </h2>
                <p className="entry-description">On AI, the pace of change, and what we value in each other.</p>
              </div>
            </Link>
          </li>
          <li className="lg-rise" style={{ animationDelay: "0.12s" }}>
            <Link
              href="/thoughts/figuring-things-out"
              className="group entry-link entry-link--work"
            >
              <div className="min-w-0">
                <h2 className="entry-title">
                  <span className="entry-name">Figuring Things Out</span>
                </h2>
                <p className="entry-description">
                  A reminder to question answers and test ideas myself.
                </p>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
