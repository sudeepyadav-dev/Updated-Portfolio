import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  GitFork,
  Github,
  Linkedin,
  Loader2,
  RefreshCw,
  Star,
} from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { profileConfig } from '../data/profile';

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export function ProfilesPage() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadGitHubData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${profileConfig.githubUsername}`),
        fetch(
          `https://api.github.com/users/${profileConfig.githubUsername}/repos?sort=updated&per_page=6`
        ),
      ]);

      if (!userRes.ok) {
        throw new Error(`GitHub API responded with status ${userRes.status}`);
      }
      const userData = (await userRes.json()) as GitHubUser;
      setUser(userData);

      if (reposRes.ok) {
        const reposData = (await reposRes.json()) as GitHubRepo[];
        setRepos(Array.isArray(reposData) ? reposData : []);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach GitHub API';
      setError(
        `Live GitHub API data could not be loaded (${message}). Use the direct GitHub button below; no placeholder statistics are shown.`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadGitHubData();
  }, []);

  return (
    <PageWrapper
      title="GitHub & Developer Profiles"
      description="Verified developer profile links and live public GitHub repository view."
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Developer Profiles"
          title="GitHub &amp; External Profiles"
          description="Direct links to verified developer profiles. Repository data is fetched live from the public GitHub API without fabricated metrics."
        />

        {/* Profile Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* GitHub Card */}
          <div className="surface-card rounded-xl p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {user?.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={`${profileConfig.name} GitHub avatar`}
                    className="h-12 w-12 rounded-xl border border-white/15 object-cover"
                  />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white">
                    <Github className="h-6 w-6" aria-hidden="true" />
                  </span>
                )}
                <div>
                  <h2 className="font-display text-xl font-bold text-white">GitHub</h2>
                  <p className="font-mono text-xs text-slate-400">@{profileConfig.githubUsername}</p>
                </div>
              </div>

              <a
                href={profileConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500"
              >
                Open GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {user ? (
              <div className="mt-5 space-y-3 border-t border-white/[0.07] pt-4">
                {user.bio && <p className="text-sm text-slate-300">{user.bio}</p>}
                <div className="flex flex-wrap gap-4 font-mono text-xs text-slate-300">
                  <span>Public Repos: {user.public_repos}</span>
                  <span>Followers: {user.followers}</span>
                  <span>Following: {user.following}</span>
                </div>
              </div>
            ) : (
              <p className="mt-5 border-t border-white/[0.07] pt-4 text-xs text-slate-400">
                Profile URL: {profileConfig.githubUrl}
              </p>
            )}
          </div>

          {/* LinkedIn Card */}
          <div className="surface-card rounded-xl p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
                  <Linkedin className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-white">LinkedIn</h2>
                  <p className="font-mono text-xs text-slate-400">
                    {profileConfig.linkedinUrl ? 'Connected Profile' : 'Configurable Placeholder'}
                  </p>
                </div>
              </div>

              {profileConfig.linkedinUrl ? (
                <a
                  href={profileConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/15 px-3.5 py-2 text-xs font-semibold text-blue-200 hover:bg-blue-500/25"
                >
                  Open LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="rounded-lg border border-dashed border-white/20 bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-slate-400">
                  URL Not Set
                </span>
              )}
            </div>

            <div className="mt-5 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-slate-400">
              {profileConfig.linkedinUrl ? (
                <p>Verified LinkedIn profile is linked above.</p>
              ) : (
                <p>
                  LinkedIn URL is intentionally left as a configurable placeholder until provided.
                  Update <code className="text-blue-300">linkedinUrl</code> in{' '}
                  <code className="text-slate-200">src/data/profile.ts</code> to activate the
                  direct external button.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Live Repository Showcase */}
        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Public GitHub Repositories
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Real-time public repositories from GitHub REST API (no synthetic activity graphs).
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadGitHubData()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="surface-card flex items-center justify-center gap-3 rounded-xl p-12 text-sm text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin text-blue-400" aria-hidden="true" />
              Fetching public repositories for @{profileConfig.githubUsername}...
            </div>
          ) : error ? (
            <div className="surface-card rounded-xl border-amber-500/25 p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="text-sm text-slate-300">{error}</p>
                  <a
                    href={profileConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Visit {profileConfig.githubUrl} directly
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ) : repos.length === 0 ? (
            <div className="surface-card rounded-xl p-8 text-center text-sm text-slate-400">
              No public repositories returned by GitHub for @{profileConfig.githubUsername} at this
              moment.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card surface-card-hover flex flex-col justify-between rounded-xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-mono text-sm font-semibold text-white">{repo.name}</h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400 line-clamp-3">
                      {repo.description || 'No repository description provided on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-slate-400">
                    <span>{repo.language ?? 'Code'}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-400" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3 text-blue-400" aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>
      </div>
    </PageWrapper>
  );
}
