import { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({ eyebrow, title, description, action }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#1c2d3f] pb-6 sm:flex-row sm:items-end">
      <div className="max-w-2xl space-y-2">
        <p className="section-eyebrow">{eyebrow}</p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#e8f2ff] sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="text-sm leading-relaxed text-[#7a9ab8] sm:text-base">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
