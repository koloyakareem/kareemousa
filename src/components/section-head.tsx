import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/reveal';

export function SectionHead({
  eyebrow,
  title,
  lede,
  icon: Icon,
  align = 'center',
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  icon?: LucideIcon;
  align?: 'center' | 'left';
}) {
  return (
    <Reveal className={`pf-section-head ${align === 'left' ? 'is-left' : ''}`.trim()}>
      <span className="pf-eyebrow">
        {Icon ? <Icon size={13} aria-hidden="true" /> : null}
        {eyebrow}
      </span>
      <h2 className="pf-section-title">{title}</h2>
      {lede ? <p className="pf-section-lede">{lede}</p> : null}
    </Reveal>
  );
}
