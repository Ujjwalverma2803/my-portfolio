"use client";
import { PinContainer } from "@/components/ui/3d-pin";

export default function Projects() {
  const projects: {
    title: string;
    desc: string;
    link: string;
    source?: string;
    emoji: string;
    tags: string[];
  }[] = [
    {
      title: "CodeArena — Interview Workspace",
      desc: "Real-time collaborative coding interview workspace featuring a Monaco code editor, low-latency Socket.IO state synchronization, and automated Gemini AI algorithmic evaluations.",
      link: "https://codearena-puce.vercel.app/", // Replace with your live Vercel link if different
      emoji: "⚡",
      tags: ["Next.js", "TypeScript", "Node.js", "Socket.IO", "Gemini API"],
    },
    {
      title: "Distributed Job Queue System",
      desc: "AI-enabled job platform with Bull priority queues, retries, and dead-letter recovery. Its Python LangGraph agent plans, researches, and verifies reports with Gemini, while PostgreSQL checkpoints state and Redis streams live progress.",
      link: "https://job-queue-api-wuz7.onrender.com",
      source: "https://github.com/Ujjwalverma2803/job-queue-system",
      emoji: "⚙️",
      tags: [
        "Node.js",
        "Bull + Redis",
        "Python",
        "FastAPI",
        "LangGraph",
        "Gemini",
        "PostgreSQL",
        "SSE",
      ],
    },
    {
      title: "URL Shortener — Microservices",
      desc: "Production-grade URL shortening service with FastAPI microservices, Redis caching, Base62 slug generation, tiered rate limiting, and real-time click analytics.",
      link: "https://url-shortener-service-vend.onrender.com/docs",
      emoji: "🔗",
      tags: ["FastAPI", "Python", "PostgreSQL", "Redis", "Docker"],
    },
  ];

  return (
    <section
      id="projects"
      className="relative pt-20 pb-24 px-6 bg-black text-center overflow-visible"
    >
      <h2 className="relative z-30 text-3xl font-bold text-white mb-16">
        Projects
      </h2>

      <div className="relative z-10 flex flex-wrap justify-center gap-10 items-start mt-8">
        {projects.map((project, idx) => (
          <div key={idx} className="mt-6">
            <PinContainer title={project.title} href={project.link}>
              <div className="w-72">
                <div className="w-full h-40 rounded-lg mb-4 bg-gradient-to-br from-indigo-900 to-purple-900 flex items-center justify-center">
                  <span className="text-7xl">{project.emoji}</span>
                </div>
                <p className="text-white text-sm mb-4 text-left">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="text-xs bg-indigo-900 text-indigo-200 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.source && (
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    View source on GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </section>
  );
}
