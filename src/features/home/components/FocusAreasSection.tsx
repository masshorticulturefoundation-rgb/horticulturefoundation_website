import { Flower2, Handshake, Sprout, Users } from 'lucide-react';
import { focusAreas } from '@/data/site/organization';
import type { FocusArea } from '@/types';
import { Container } from '@/components/layout/Container';
import { MotionReveal } from '@/components/motion/MotionReveal';

const iconMap: Record<FocusArea['iconName'], typeof Sprout> = {
  sprout: Sprout,
  users: Users,
  flower: Flower2,
  handshake: Handshake,
};

export function FocusAreasSection() {
  return (
    <section
      id="focus-areas"
      aria-label="Key focus areas"
      className="relative z-20 -mt-12 pb-12"
    >
      <Container>
        <MotionReveal>
          <div className="grid gap-4 rounded-2xl border border-natural-beige/80 bg-white p-4 shadow-sm sm:grid-cols-2 sm:p-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-natural-beige/70">
            {focusAreas.map((area, index) => {
              const Icon = iconMap[area.iconName];
              return (
                <MotionReveal
                  key={area.id}
                  delay={index * 0.08}
                  className="group flex flex-col items-center px-4 py-3 text-center transition-transform duration-300 hover:-translate-y-1"
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-light-green/50 text-forest-green transition-all duration-300 group-hover:scale-110 group-hover:bg-forest-green group-hover:text-white"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-3 font-serif text-base font-semibold text-forest-green">
                    {area.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75">
                    {area.description}
                  </p>
                </MotionReveal>
              );
            })}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
