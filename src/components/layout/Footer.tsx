import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profileConfig } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[#1c2d3f] bg-[#0b0f14]">
      <div className="section-container py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-2.5">
            <p className="font-display text-base font-semibold text-[#e8f2ff]">
              {profileConfig.name}
            </p>
            <p className="text-sm text-[#7a9ab8]">{profileConfig.title}</p>
            <div className="flex items-center gap-2 text-xs text-[#5e7c96]">
              <MapPin className="h-3.5 w-3.5 text-[#4a9eff]" aria-hidden="true" />
              <span>{profileConfig.location}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <Link to="/about" className="text-[#5e7c96] hover:text-[#4a9eff] transition-colors">
              About Me
            </Link>
            <Link to="/skills" className="text-[#5e7c96] hover:text-[#4a9eff] transition-colors">
              Skills
            </Link>
            <Link to="/experience" className="text-[#5e7c96] hover:text-[#4a9eff] transition-colors">
              Experience
            </Link>
            <Link to="/projects" className="text-[#5e7c96] hover:text-[#4a9eff] transition-colors">
              Projects
            </Link>
            <Link to="/architecture" className="text-[#5e7c96] hover:text-[#4a9eff] transition-colors">
              Architecture
            </Link>
            <Link to="/education" className="text-[#5e7c96] hover:text-[#4a9eff] transition-colors">
              Education
            </Link>
            <Link to="/profiles" className="text-[#5e7c96] hover:text-[#4a9eff] transition-colors">
              GitHub &amp; Profiles
            </Link>
            <Link to="/contact" className="text-[#5e7c96] hover:text-[#4a9eff] transition-colors">
              Contact
            </Link>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#5e7c96]">
              Developer Profiles
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={profileConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[#1c2d3f] bg-[#0f1520] px-3 py-1.5 font-mono text-xs text-[#7a9ab8] transition-colors hover:border-[#4a9eff]/45 hover:text-[#4a9eff]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>

              {profileConfig.linkedinUrl ? (
                <a
                  href={profileConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-[#1c2d3f] bg-[#0f1520] px-3 py-1.5 font-mono text-xs text-[#7a9ab8] transition-colors hover:border-[#4a9eff]/45 hover:text-[#4a9eff]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/profiles"
                  className="inline-flex items-center gap-1.5 rounded border border-dashed border-[#243648] bg-[#0f1520] px-3 py-1.5 font-mono text-xs text-[#5e7c96] transition-colors hover:border-[#4a9eff]/45 hover:text-[#b8cfe0]"
                  title={profileConfig.linkedinPlaceholderNote}
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn (Configurable)
                </Link>
              )}

              <a
                href={`mailto:${profileConfig.email}`}
                className="inline-flex items-center gap-1.5 rounded border border-[#1c2d3f] bg-[#0f1520] px-3 py-1.5 font-mono text-xs text-[#7a9ab8] transition-colors hover:border-[#4a9eff]/45 hover:text-[#4a9eff]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#1c2d3f] pt-5 font-mono text-[11px] text-[#5e7c96] sm:flex-row sm:items-center">
          <p>
            {profileConfig.name} · {profileConfig.title} · {year}
          </p>
          <p>Java · Spring Boot · Microservices · Kafka · SQL Server</p>
        </div>
      </div>
    </footer>
  );
}
