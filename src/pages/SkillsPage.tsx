import { useMemo, useState } from 'react';
import { Activity, Cloud, Code2, Database, Search, Server, Workflow } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { Reveal } from '../components/common/Reveal';
import { skillCategories } from '../data/skills';
import { SkillCategory } from '../types/portfolio';

const categoryIconMap: Record<SkillCategory['iconName'], typeof Code2> = {
  Code2,
  Server,
  Workflow,
  Database,
  Cloud,
  Activity,
};

export function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return skillCategories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        if (!normalized) return cat;
        const matchingItems = cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(normalized) ||
            item.context.toLowerCase().includes(normalized)
        );
        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, query]);

  return (
    <PageWrapper
      title="Technical Skills"
      description="Categorized Java, Spring Boot, Microservices, Kafka, SQL Server, PostgreSQL, Redis, Docker, and Monitoring stack."
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Engineering Skills &amp; Ecosystem"
          description="Grouped by architectural layer and practical engineering usage—without arbitrary proficiency percentages."
        />

        {/* Filter & Search Bar */}
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'border border-blue-500/40 bg-blue-500/15 text-blue-200'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? 'border border-blue-500/40 bg-blue-500/15 text-blue-200'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. Kafka, JWT)..."
              aria-label="Filter technical skills"
              className="w-full rounded-lg border border-white/10 bg-[#0b0d13] py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500/50 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Grid */}
        {filteredCategories.length === 0 ? (
          <div className="surface-card rounded-xl p-10 text-center">
            <p className="text-sm text-slate-400">
              No skills matched "<span className="text-slate-200">{query}</span>".
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 text-xs font-semibold text-blue-400 hover:text-blue-300"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredCategories.map((category, idx) => {
              const Icon = categoryIconMap[category.iconName];
              return (
                <Reveal key={category.id} delay={idx * 0.04}>
                  <section className="surface-card h-full rounded-xl p-6">
                    <div className="flex items-start gap-3.5 border-b border-white/[0.07] pb-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-semibold text-white">
                          {category.title}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-400">{category.subtitle}</p>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {category.items.map((skill) => (
                        <li
                          key={skill.name}
                          className="rounded-lg border border-white/[0.05] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-blue-400/25"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-slate-100 sm:text-sm">
                              {skill.name}
                            </span>
                            {skill.tag && (
                              <span className="rounded border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-300">
                                {skill.tag}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            {skill.context}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
