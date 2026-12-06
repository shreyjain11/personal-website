import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects — Shrey Jain",
  description: "Software projects and experiments.",
};

interface Project {
  name: string;
  url: string;
  description: string;
  paper?: string;
}

const projects: Project[] = [
  {
    name: "AutoSPECTRA",
    url: "https://spectra.yashaektefaie.com/",
    description:
      "Has your coding agent audit where a scientific foundation model actually generalizes.",
    paper: "https://www.biorxiv.org/content/10.64898/2026.11.03.763979v1",
  },
  {
    name: "Veritas",
    url: "https://veritas.jainshrey.com/",
    description:
      "Tells you whether your favorite models are genuinely capable or just larping their benchmark scores.",
  },
  {
    name: "Plexus",
    url: "https://plexus.jainshrey.com/",
    description:
      "Lets you play music with your hands: a webcam tracks them, one plays melody, the other holds chords.",
  },
  {
    name: "Orbitype",
    url: "https://orbitype.jainshrey.com/",
    description:
      "Turns a few seconds of video into a moving 3D object you can orbit, freeze and scrub, right in your browser.",
  },
  {
    name: "Chronoscene",
    url: "https://chronoscene.vercel.app/",
    description:
      "Open a moving 3D point cloud in your browser, orbit the scene, and scrub through it frame by frame.",
  },
];

export default function Projects() {
  return (
    <main className="page-shell">
      <div>
        <header className="content-haze collection-header lg-rise">
          <p className="page-eyebrow">Selected work</p>
          <h1 className="page-title">Projects</h1>
          <p className="page-lede">
            Tools I’ve built to evaluate AI, play music, and explore 3D motion.
          </p>
        </header>

        <ul className="content-haze entry-list" aria-label="Selected projects">
          {projects.map((project, i) => (
            <li
              key={project.name}
              className="lg-rise"
              style={{ animationDelay: `${0.12 + i * 0.07}s` }}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group entry-link"
              >
                <div className="min-w-0">
                  <h2 className="entry-title">
                    <span className="entry-name">{project.name}</span>
                  </h2>
                  <p className="entry-description">
                    {project.description}
                  </p>
                </div>

                <svg
                  aria-hidden="true"
                  className="entry-arrow"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
              {project.paper && (
                <a
                  href={project.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prose-link entry-paper"
                >
                  Read the paper
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
