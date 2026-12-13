import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profileConfig } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-white/[0.08] bg-[#07080c]">
      <div className="section-container py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Identity */}
          <div className="space-y-3">
            <p className="font-display text-base font-semibold text-white">{profileConfig.name}</p>
            <p className="text-sm text-slate-400">{profileConfig.title}</p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>{profileConfig.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-2 text-sm">
            <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
              About Me
            </Link>
            <Link to="/skills" className="text-slate-400 hover:text-white transition-colors">
              Technical Skills
            </Link>
            <Link to="/experience" className="text-slate-400 hover:text-white transition-colors">
              Experience
            </Link>
            <Link to="/projects" className="text-slate-400 hover:text-white transition-colors">
              Featured Projects
            </Link>
            <Link to="/architecture" className="text-slate-400 hover:text-white transition-colors">
              System Architecture
            </Link>
            <Link to="/education" className="text-slate-400 hover:text-white transition-colors">
              Education
            </Link>
            <Link to="/profiles" className="text-slate-400 hover:text-white transition-colors">
              GitHub &amp; Profiles
            </Link>
            <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
              Contact
            </Link>
          </div>

          {/* External Links */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Developer Profiles
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={profileConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/profiles"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-white/15 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-violet-400/40 hover:text-slate-200"
                  title={profileConfig.linkedinPlaceholderNote}
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn (Configurable)
                </Link>
              )}

              <a
                href={`mailto:${profileConfig.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} {profileConfig.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Java · Spring Boot · Microservices · Event-Driven Systems
          </p>
        </div>
      </div>
    </footer>
  );
}
