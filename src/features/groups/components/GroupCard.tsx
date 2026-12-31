import { Link } from 'react-router-dom';
import { ArrowRight, Sprout } from 'lucide-react';
import type { Group } from '@/types';
import { OptimizedImage } from '@/components/common/OptimizedImage';

interface GroupCardProps {
  group: Group;
}

export function GroupCard({ group }: GroupCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-natural-beige/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <OptimizedImage
        src={group.image}
        alt={group.name}
        aspectClassName="aspect-[4/3]"
        imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
        fallbackLabel={group.name}
      />
      <div className="flex flex-1 flex-col p-5">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-light-green/50 px-3 py-1 text-[11px] font-semibold text-forest-green">
          <Sprout className="h-3 w-3 shrink-0 text-leaf-green" aria-hidden="true" />
          Formed &amp; Organised by MHF
        </span>
        <h3 className="mt-2.5 font-serif text-lg font-semibold text-forest-green">
          {group.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/80">
          {group.description}
        </p>
        <Link
          to={`/gallery/groups/${group.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-forest-green transition-colors group-hover:text-dark-green"
        >
          <span>View Gallery</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
