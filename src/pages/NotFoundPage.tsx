import { Link } from 'react-router-dom';
import { ArrowLeft, Terminal } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';

export function NotFoundPage() {
  return (
    <PageWrapper title="404 Not Found">
      <div className="section-container flex min-h-[55vh] flex-col items-center justify-center text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
          <Terminal className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-5 font-mono text-xs uppercase tracking-widest text-blue-400">
          HTTP 404 // ROUTE_NOT_FOUND
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Endpoint Does Not Exist
        </h1>
        <p className="mt-3 max-w-md text-sm text-slate-400">
          The page you requested could not be routed. Return to the main portfolio or explore
          featured backend projects.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/25"
          >
            View Projects
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
