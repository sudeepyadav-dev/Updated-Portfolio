import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { SkillsGrid } from '../components/skills/SkillsGrid';
import { skillCategories } from '../data/skills';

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
          eyebrow="Technical Profile"
          title="Skills &amp; Backend Ecosystem"
          description="Hover or focus any skill pill to view practical engineering context—organized cleanly without arbitrary proficiency percentages."
        />

        {/* Filter & Search Bar */}
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'border border-[#4a9eff]/50 bg-[#4a9eff]/15 text-[#4a9eff]'
                  : 'border border-[#1c2d3f] bg-[#0f1520] text-[#7a9ab8] hover:border-[#243648] hover:text-[#e8f2ff]'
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
                className={`rounded px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? 'border border-[#4a9eff]/50 bg-[#4a9eff]/15 text-[#4a9eff]'
                    : 'border border-[#1c2d3f] bg-[#0f1520] text-[#7a9ab8] hover:border-[#243648] hover:text-[#e8f2ff]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5e7c96]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. Kafka, JWT)..."
              aria-label="Filter technical skills"
              className="w-full rounded border border-[#1c2d3f] bg-[#0f1520] py-2 pl-9 pr-3 font-mono text-base text-[#e8f2ff] placeholder:text-[#5e7c96] focus:border-[#4a9eff]/60 focus:outline-none sm:text-xs"
            />
          </div>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="surface-card rounded-lg p-10 text-center">
            <p className="text-sm text-[#7a9ab8]">
              No skills matched "<span className="text-[#e8f2ff]">{query}</span>".
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 font-mono text-xs font-semibold text-[#4a9eff] hover:text-[#e8f2ff]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <SkillsGrid categories={filteredCategories} />
        )}
      </div>
    </PageWrapper>
  );
}
