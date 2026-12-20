import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { GitHubHeatmap } from "@/components/GitHubHeatmap";
import { LiveClock } from "@/components/LiveClock";
import { BottomDock } from "@/components/BottomDock";
import { DynamicTagline } from "@/components/DynamicTagline";

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

const ALL_SKILLS = portfolio.skills.flatMap((g) => g.items);

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-[#0b0b0c] text-[#f4f4f5]">
      <main className="mx-auto max-w-2xl px-5 pt-10 pb-32 sm:px-6 sm:pt-14">
        <header className="mb-12">
          <p className="mb-3 text-xs text-[#8a8a93]">{portfolio.greeting} 👋</p>

          <div className="dot-matrix-banner h-36 sm:h-44 w-full rounded-xl border border-white/10" />

          <div className="-mt-12 px-4 sm:px-6">
            <div className="h-24 w-24 overflow-hidden rounded-2xl border border-white/10 bg-[#141416] flex items-center justify-center text-xl font-bold">
              {portfolio.avatarUrl ? (
                <img
                  src={portfolio.avatarUrl}
                  alt={portfolio.shortName}
                  className="h-full w-full object-cover object-[50%_70%]"
                />
              ) : (
                portfolio.initials
              )}
            </div>

            <div className="mt-4">
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight">
                {portfolio.name}
              </h1>
              <DynamicTagline />
            </div>
          </div>
        </header>

        <section id="about" className="mb-12 space-y-4">
          <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl">
            About Me
          </h2>
          <p className="text-[13.5px] leading-relaxed text-[#f4f4f5]/90">
            {portfolio.about.intro}
          </p>
          <ul className="space-y-2 text-[13px] leading-relaxed text-[#8a8a93]">
            {portfolio.about.bullets.map((bullet, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8a8a93]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12 space-y-4">
          <p className="text-xs text-[#8a8a93]">
            My social links if you wish to connect with me
          </p>

          <div className="flex flex-wrap gap-2.5">
            {portfolio.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.icon];
              const isMail = s.href.startsWith("mailto:");
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#141416] px-3.5 py-2 text-xs hover:border-white/25"
                >
                  <Icon className="h-3.5 w-3.5 text-[#8a8a93]" />
                  {s.label}
                </a>
              );
            })}
          </div>

          <GitHubHeatmap />
        </section>

        <section id="experience" className="mb-12 space-y-5">
          <div>
            <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl">
              Experience
            </h2>
            <p className="mt-1 text-xs text-[#8a8a93]">
              My journey as a web developer
            </p>
          </div>

          <div className="ml-2 space-y-8 border-l border-white/10 pl-6">
            {portfolio.experience.map((job) => (
              <article key={job.company} className="relative">
                <span className="absolute -left-[29px] top-2.5 h-2.5 w-2.5 rounded-full bg-[#8a8a93] ring-4 ring-[#0b0b0c]" />

                <div className="flex flex-col justify-between gap-2 sm:flex-row">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141416] text-xs font-semibold">
                      AL
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold">{job.company}</h3>
                        <span className="rounded border border-white/10 bg-[#141416] px-2 py-0.5 text-[10px] text-[#8a8a93]">
                          Internship
                        </span>
                      </div>
                      <p className="text-xs text-[#8a8a93]">{job.role}</p>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#8a8a93] sm:text-right">
                    <p>{job.period}</p>
                    <p>{job.location}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-[12.5px] leading-relaxed text-[#f4f4f5]/85">
                  {job.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8a8a93]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["React.js", "JavaScript", "HTML5", "CSS3", "GitHub"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-[#141416] px-2 py-0.5 text-[10.5px] text-[#8a8a93]"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="mb-12 space-y-5">
          <div>
            <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl">
              Projects
            </h2>
            <p className="mt-1 text-xs text-[#8a8a93]">
              A collection of things I&apos;ve built
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {portfolio.projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141416] hover:border-white/25"
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-32 w-full border-b border-white/10 object-cover object-top"
                  />
                ) : (
                  <div className="dot-matrix-banner flex h-32 items-center justify-center border-b border-white/10 px-4 text-center">
                    <span className="font-[family-name:var(--font-silkscreen)] text-[11px] text-[#f4f4f5]/70">
                      {project.title.toUpperCase()}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between text-[10.5px] text-[#8a8a93]">
                    <span>{project.category}</span>
                    <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] uppercase text-emerald-400">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-2 text-sm font-semibold">{project.title}</h3>
                  <p className="mt-1.5 flex-1 text-[12px] leading-relaxed text-[#8a8a93]">
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/10 bg-[#0b0b0c] px-2 py-0.5 text-[10px] text-[#8a8a93]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex gap-4 border-t border-white/10 pt-3 text-[11px] text-[#8a8a93]">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#f4f4f5]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-[#f4f4f5]"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="mb-12 space-y-4">
          <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl">
            Skills &amp; Technologies
          </h2>
          <div className="flex flex-wrap gap-2">
            {ALL_SKILLS.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#141416] px-3 py-1.5 text-xs text-[#f4f4f5]/90"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-12 space-y-3 rounded-xl border border-white/10 bg-[#141416] p-4 sm:p-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[#8a8a93]">
              Education
            </span>
            <p className="text-[12.5px]">
              {portfolio.education.institution}{" "}
              <span className="text-[#8a8a93]">
                ({portfolio.education.degree}, {portfolio.education.period})
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 pt-3 sm:flex-row sm:justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[#8a8a93]">
              Certifications
            </span>
            <div className="flex flex-wrap gap-1.5 sm:justify-end">
              {portfolio.certifications.map((cert) => (
                <span
                  key={cert}
                  className="rounded border border-white/10 bg-[#0b0b0c] px-2 py-0.5 text-[10.5px] text-[#8a8a93]"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </section>

        <footer id="connect" className="space-y-5 border-t border-white/10 pt-8">
          <div className="space-y-2">
            <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl">
              Let&apos;s connect
            </h2>
            <p className="text-[13px] text-[#8a8a93]">{portfolio.connect.cta}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${portfolio.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#141416] px-3.5 py-2 text-xs hover:border-white/25"
            >
              <Mail className="h-3.5 w-3.5" />
              {portfolio.email}
            </a>
            <a
              href={`tel:${portfolio.phone}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#141416] px-3.5 py-2 text-xs text-[#8a8a93] hover:text-[#f4f4f5]"
            >
              <Phone className="h-3.5 w-3.5" />
              {portfolio.phone}
            </a>
            <a
              href={portfolio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#141416] px-3.5 py-2 text-xs text-[#8a8a93] hover:text-[#f4f4f5]"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </a>
          </div>

          <LiveClock />

          <p className="text-[11px] text-[#8a8a93]/80">
            © {portfolio.copyrightYear} {portfolio.shortName}. All rights reserved.
          </p>
        </footer>
      </main>

      <BottomDock />
    </div >
  );
}
