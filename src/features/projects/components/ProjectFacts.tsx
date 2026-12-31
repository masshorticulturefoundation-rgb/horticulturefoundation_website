import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Calendar,
  MapPin,
  Sprout,
  Tag,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { projects } from '@/data/projects/projects';
import { Container } from '@/components/layout/Container';
import { optimizeCloudinaryUrl } from '@/utils/cloudinary-url';

type Project = (typeof projects)[number];
type Value = string | number | undefined;

/** Clean editorial fact sheet sitting below the project banner. */
export function ProjectFacts({ project }: { project: Project }) {
  const main = (
    [
      ['Crop', project.crop, Sprout, true],
      ['Location', project.location, MapPin, false],
      ['Target Beneficiaries', project.targetBeneficiaries, Users, false],
    ] as [string, Value, LucideIcon, boolean][]
  ).filter(([, value]) => Boolean(value));

  const record = (
    [
      ['Category', project.category, Tag],
      ['Start Year', project.startYear, Calendar],
      ['Status', project.status, null],
    ] as [string, Value, LucideIcon | null][]
  ).filter(([, value]) => Boolean(value));

  if (main.length + record.length === 0) return null;

  return (
    <Container className="relative z-10 mt-6 sm:mt-8">
      <section
        aria-label="Project key facts"
        className="overflow-hidden rounded-2xl border border-natural-beige/80 bg-white shadow-sm"
      >
        {/* Top subtle botanical accent line */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-dark-green via-forest-green to-leaf-green"
        />

        {main.length > 0 && (
          <dl className="grid grid-cols-1 divide-y divide-natural-beige/70 md:grid-cols-3 md:divide-x md:divide-y-0">
            {main.map(([label, value, Icon, isSerif]) => (
              <div
                key={label}
                className="flex min-w-0 items-start gap-4 p-5 transition-colors duration-200 hover:bg-warm-ivory/40 sm:p-6"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-green/50 text-forest-green ring-1 ring-forest-green/10">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-leaf-green uppercase">
                    {label}
                  </dt>
                  <dd
                    className={
                      isSerif
                        ? 'mt-1.5 font-serif text-lg leading-snug font-semibold text-dark-green'
                        : 'mt-1.5 font-sans text-sm leading-relaxed font-medium text-charcoal/90 sm:text-[15px]'
                    }
                  >
                    {value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        )}

        {record.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-natural-beige/70 bg-warm-ivory/75 px-5 py-3.5 text-sm sm:px-6">
            <dl className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {record.map(([label, value, Icon]) => (
                <div key={label} className="inline-flex items-center gap-2">
                  {Icon ? (
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-leaf-green"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-leaf-green"
                    />
                  )}
                  <dt className="text-xs font-medium text-charcoal/65">
                    {label}:
                  </dt>
                  <dd className="inline-flex items-center rounded-full border border-forest-green/15 bg-white px-2.5 py-0.5 text-xs font-semibold text-forest-green capitalize">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="#overview"
              className="hidden items-center gap-1.5 text-xs font-semibold text-forest-green transition-colors hover:text-dark-green sm:inline-flex"
            >
              <span>Project Overview</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </section>
    </Container>
  );
}

/** Summary text, photo viewer and a counted index of the rest of the page. */
export function ProjectAbout({
  project,
  beats,
  images,
}: {
  project: Project;
  beats: string[];
  images: string[];
}) {
  const [selected, setSelected] = useState(0);
  const src = images[selected] ?? images[0];
  const [lead, ...rest] = beats;

  const contents = [
    { href: '#objectives', label: 'Objectives', count: project.objectives?.length ?? 0 },
    { href: '#activities', label: 'Activities', count: project.activities?.length ?? 0 },
    { href: '#support', label: 'Support provided', count: project.beneficiarySupport?.length ?? 0 },
    { href: '#support', label: 'Expected outcomes', count: project.expectedOutcomes?.length ?? 0 },
  ].filter((item) => item.count > 0);

  return (
    <>
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={src ? 'lg:col-span-6' : 'lg:col-span-9'}>
          <h2 className="border-l-4 border-leaf-green pl-4 font-serif text-3xl font-semibold text-dark-green sm:text-4xl">
            About this project
          </h2>
          <p className="mt-6 font-serif text-xl leading-relaxed text-forest-green sm:text-2xl">
            {lead}
          </p>
          <div className="mt-5 max-w-prose space-y-4 leading-relaxed text-charcoal">
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {src && (
          <figure className="min-w-0 lg:sticky lg:top-28 lg:col-span-6">
            <img
              src={optimizeCloudinaryUrl(src, { width: 1200 })}
              alt={`${project.title}, photo ${String(selected + 1)}`}
              className="aspect-[4/3] w-full rounded-2xl bg-natural-beige object-cover"
            />
            {images.length > 1 && (
              <div className="mt-3 flex gap-3 overflow-x-auto p-1">
                {images.map((image, i) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => {
                      setSelected(i);
                    }}
                    aria-label={`Show photo ${String(i + 1)}`}
                    aria-pressed={image === src}
                    className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg ring-offset-2 focus-visible:outline-2 focus-visible:outline-forest-green ${image === src ? 'ring-2 ring-forest-green' : 'opacity-70 hover:opacity-100'}`}
                  >
                    <img
                      src={optimizeCloudinaryUrl(image, { width: 200 })}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </figure>
        )}
      </div>

      {contents.length > 0 && (
        <nav aria-label="What this project covers" className="mt-14">
          <h3 className="font-serif text-xl font-semibold text-dark-green">
            What this project covers
          </h3>
          <ul className="mt-4 grid border-t-2 border-dark-green sm:grid-cols-2 sm:gap-x-10 lg:flex lg:gap-x-8">
            {contents.map((item) => (
              <li key={item.label} className="flex-1 border-b border-natural-beige">
                <a
                  href={item.href}
                  className="group flex items-center gap-4 py-5 text-dark-green focus-visible:outline-2 focus-visible:outline-forest-green"
                >
                  <span className="font-serif text-4xl font-semibold text-forest-green tabular-nums">
                    {item.count}
                  </span>
                  <span className="flex-1 text-sm font-semibold group-hover:underline">
                    {item.label}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
