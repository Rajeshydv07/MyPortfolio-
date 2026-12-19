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

const ALL_SKILLS = portfolio.skills.flatMap((group) => group.items);

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-[#0b0b0c] text-[#f4f4f5]">
      <main className="mx-auto w-full max-w-2xl px-5 pt-10 pb-32 sm:px-6 sm:pt-14">
        {/* 1. Greeting & Dot-Matrix Banner */}
        <header className="mb-12">
          <p className="mb-3 text-xs tracking-wide text-[#8a8a93]">
            {portfolio.greeting} <span aria-hidden="true">👋</span>
          </p>

          <div
            className="dot-matrix-banner h-36 sm:h-44 w-full rounded-xl border border-white/[0.08]"
            role="presentation"
          />

          {/* 2. Hero Identity */}
          <div className="relative -mt-12 px-4 sm:px-6">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#141416] text-xl font-bold tracking-wider text-[#f4f4f5]">
              {portfolio.avatarUrl ? (
                <img
                  src={portfolio.avatarUrl}
                  alt={portfolio.shortName}
                  className="h-full w-full object-cover object-[50%_70%]"
                />
              ) : (
                <span>{portfolio.initials}</span>
              )}
            </div>

            <div className="mt-4">
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#f4f4f5]">
                {portfolio.name}
              </h1>
              <DynamicTagline />
            </div>
          </div>
        </header>

        {/* 3. About Me */}
        <section id="about" className="mb-12 space-y-4">
          <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl tracking-wide text-[#f4f4f5]">
            About Me
          </h2>

          <p className="text-[13.5px] leading-relaxed text-[#f4f4f5]/90">
            {portfolio.about.intro}
          </p>

          <ul className="space-y-2.5 pt-1 text-[13px] leading-relaxed text-[#8a8a93]">
            {portfolio.about.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8a8a93]/70" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Social Links & GitHub Heatmap */}
        <section
          aria-label="Social links and activity"
          className="mb-12 space-y-4"
        >
          <p className="text-xs text-[#8a8a93]">
            My social links if you wish to connect with me
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {portfolio.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.icon];
              const isMail = social.href.startsWith("mailto:");
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-2 rounded-md border border-white/[0.1] bg-[#141416] px-3.5 py-2 text-xs text-[#f4f4f5] transition-colors hover:border-white/25 hover:bg-[#1a1a1d]"
                >
                  <Icon className="h-3.5 w-3.5 text-[#8a8a93]" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>

          <GitHubHeatmap />
        </section>

        {/* 5. Experience (Timeline style) */}
        <section id="experience" className="mb-12 space-y-5">
          <div className="space-y-1">
            <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl tracking-wide text-[#f4f4f5]">
              Experience
            </h2>
            <p className="text-xs text-[#8a8a93]">
              My journey as a software developer
            </p>
          </div>

          <div className="relative border-l border-white/[0.08] pl-6 space-y-8 ml-2">
            {portfolio.experience.map((job) => (
              <article key={`${job.company}-${job.role}`} className="relative">
                <span className="absolute -left-[29px] top-2.5 h-2.5 w-2.5 rounded-full bg-[#8a8a93] ring-4 ring-[#0b0b0c]" />

                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#141416] text-xs font-semibold tracking-wider text-[#f4f4f5]">
                      AL
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-[#f4f4f5]">
                          {job.company}
                        </h3>
                        <span className="rounded border border-white/[0.08] bg-[#141416] px-2 py-0.5 text-[10px] text-[#8a8a93]">
                          Internship
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#8a8a93]">
                        {job.role}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right text-[11px] text-[#8a8a93] shrink-0">
                    <p>{job.period}</p>
                    <p>{job.location}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#8a8a93]">
                    Key Responsibilities
                  </p>
                  <ul className="space-y-1.5 text-[12.5px] leading-relaxed text-[#f4f4f5]/85">
                    {job.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8a8a93]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#8a8a93]">
                    Technology Used
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {["React.js", "JavaScript", "HTML5", "CSS3", "GitHub"].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.08] bg-[#141416] px-2 py-0.5 text-[10.5px] text-[#8a8a93]"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6. Projects (Card Grid) */}
        <section id="projects" className="mb-12 space-y-5">
          <div className="space-y-1">
            <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl tracking-wide text-[#f4f4f5]">
              Projects
            </h2>
            <p className="text-xs text-[#8a8a93]">
              A collection of things I&apos;ve built
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {portfolio.projects.map((project, idx) => (
              <article
                key={project.title}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#141416] transition-colors hover:border-white/20"
              >
                {/* Minimal preview header */}
                <div className="dot-matrix-banner flex h-28 items-center justify-center border-b border-white/[0.06] px-4 text-center">
                  <span className="font-[family-name:var(--font-silkscreen)] text-[11px] tracking-wider text-[#f4f4f5]/70">
                    {idx === 0 ? "ATTENDANCE · AUTO" : "TECHNOVA · WEB"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#8a8a93]">
                    <span>
                      {idx === 0 ? "Automation · Python" : "Web · Landing Page"}
                    </span>
                    <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-emerald-400">
                      Code
                    </span>
                  </div>

                  <h3 className="mt-2 text-sm font-semibold text-[#f4f4f5]">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 flex-1 text-[12px] leading-relaxed text-[#8a8a93]">
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/[0.08] bg-[#0b0b0c] px-2 py-0.5 text-[10px] text-[#8a8a93]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-3 border-t border-white/[0.06] pt-3 text-[11px] text-[#8a8a93]">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#f4f4f5] transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-[#f4f4f5] transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 7. Skills & Technologies (Badge Row) */}
        <section id="skills" className="mb-12 space-y-4">
          <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl tracking-wide text-[#f4f4f5]">
            Skills &amp; Technologies
          </h2>

          <div className="flex flex-wrap gap-2">
            {ALL_SKILLS.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#141416] px-3 py-1.5 text-xs text-[#f4f4f5]/90 transition-colors hover:border-white/20"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* 8. Certifications & Education (Compact Row) */}
        <section
          aria-label="Education and certifications"
          className="mb-12 rounded-xl border border-white/[0.08] bg-[#141416] p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#8a8a93]">
              Education
            </span>
            <p className="text-[12.5px] text-[#f4f4f5]">
              {portfolio.education.institution}{" "}
              <span className="text-[#8a8a93]">
                ({portfolio.education.degree}, {portfolio.education.period})
              </span>
            </p>
          </div>

          <div className="border-t border-white/[0.06] pt-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <span className="shrink-0 text-[11px] uppercase tracking-[0.12em] text-[#8a8a93]">
              Certifications
            </span>
            <div className="flex flex-wrap gap-1.5 sm:justify-end">
              {portfolio.certifications.map((cert) => (
                <span
                  key={cert}
                  className="rounded border border-white/[0.08] bg-[#0b0b0c] px-2 py-0.5 text-[10.5px] text-[#8a8a93]"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Let's Connect Footer */}
        <footer
          id="connect"
          className="border-t border-white/[0.08] pt-8 space-y-5"
        >
          <div className="space-y-2.5">
            <h2 className="font-[family-name:var(--font-silkscreen)] text-lg sm:text-xl tracking-wide text-[#f4f4f5]">
              Let&apos;s connect
            </h2>
            <p className="text-[13px] leading-relaxed text-[#8a8a93]">
              {portfolio.connect.cta}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${portfolio.email}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] bg-[#141416] px-3.5 py-2 text-xs text-[#f4f4f5] transition-colors hover:border-white/25 hover:bg-[#1a1a1d]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
            <a
              href={`tel:${portfolio.phone}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#141416] px-3.5 py-2 text-xs text-[#8a8a93] transition-colors hover:border-white/20 hover:text-[#f4f4f5]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{portfolio.phone}</span>
            </a>
            <a
              href={portfolio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#141416] px-3.5 py-2 text-xs text-[#8a8a93] transition-colors hover:border-white/20 hover:text-[#f4f4f5]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>

          <div className="pt-4">
            <LiveClock />
          </div>

          <p className="text-[11px] text-[#8a8a93]/80">
            © {portfolio.copyrightYear} {portfolio.shortName}. All rights reserved.
          </p>
        </footer>
      </main>

      {/* 10. Floating Bottom Dock */}
      <BottomDock />
    </div>
  );
}
