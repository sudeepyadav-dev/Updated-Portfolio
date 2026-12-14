import { useState } from 'react';
import { Activity, Cloud, Code2, Database, Server, Workflow } from 'lucide-react';
import { SkillCategory, SkillItem } from '../../types/portfolio';
import { Reveal } from '../common/Reveal';

const categoryIconMap: Record<SkillCategory['iconName'], typeof Code2> = {
  Code2,
  Server,
  Workflow,
  Database,
  Cloud,
  Activity,
};

interface SkillsGridProps {
  categories: SkillCategory[];
}

export function SkillsGrid({ categories }: SkillsGridProps) {
  const [hoveredByCategory, setHoveredByCategory] = useState<Record<string, SkillItem | null>>({});

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category, idx) => {
        const Icon = categoryIconMap[category.iconName];
        const activeSkill = hoveredByCategory[category.id] ?? null;

        return (
          <Reveal key={category.id} delay={idx * 0.04} className="min-w-0">
            <section
              onMouseLeave={() =>
                setHoveredByCategory((prev) => ({ ...prev, [category.id]: null }))
              }
              className="surface-card surface-card-hover flex h-full min-w-0 flex-col justify-between rounded-lg p-5 sm:p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#4a9eff]">
                    {category.title}
                  </h3>
                  <Icon className="h-4 w-4 text-[#5e7c96]" aria-hidden="true" />
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => {
                    const isFocused = activeSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() =>
                          setHoveredByCategory((prev) => ({
                            ...prev,
                            [category.id]: prev[category.id]?.name === skill.name ? null : skill,
                          }))
                        }
                        onMouseEnter={() =>
                          setHoveredByCategory((prev) => ({ ...prev, [category.id]: skill }))
                        }
                        onFocus={() =>
                          setHoveredByCategory((prev) => ({ ...prev, [category.id]: skill }))
                        }
                        className={`skill-pill text-left ${
                          isFocused
                            ? '!border-[#4a9eff]/45 !bg-[#4a9eff]/15 !text-[#4a9eff]'
                            : ''
                        }`}
                      >
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Subtle contextual detail revealed cleanly on hover/focus */}
              <div className="mt-5 border-t border-[#1c2d3f] pt-3 min-h-[2.75rem]">
                {activeSkill ? (
                  <p className="text-xs leading-relaxed text-[#b8cfe0]">
                    <span className="font-mono font-semibold text-[#4a9eff]">
                      {activeSkill.name}:{' '}
                    </span>
                    {activeSkill.context}
                  </p>
                ) : (
                  <p className="text-xs leading-relaxed text-[#5e7c96]">{category.subtitle}</p>
                )}
              </div>
            </section>
          </Reveal>
        );
      })}
    </div>
  );
}
