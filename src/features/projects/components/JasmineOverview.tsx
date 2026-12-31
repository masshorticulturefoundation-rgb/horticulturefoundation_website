import {
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  Flower2,
  GraduationCap,
  Handshake,
  Home,
  Ruler,
  ShoppingBasket,
  Sprout,
  Store,
  Users,
  Wrench,
} from 'lucide-react';
import { MaskedImage } from '@/components/motion/MaskedImage';
import { MotionReveal } from '@/components/motion/MotionReveal';

interface JasmineOverviewProps {
  project: {
    description: string;
    overview?: readonly string[] | undefined;
    image?: string | undefined;
    overviewImage?: string | undefined;
  };
}

const facts = [
  { icon: Ruler, label: 'Land needed', value: '5 cents' },
  { icon: Sprout, label: 'Planting material', value: '210 plants' },
  { icon: Users, label: 'Who it is for', value: 'Local households and homemakers' },
  { icon: Handshake, label: 'Our support', value: 'Training, technical guidance and selling help' },
];

const reasons = [
  { icon: Home, text: 'Can be grown on a small plot of 5 cents.' },
  { icon: Flower2, text: 'Jasmine flowers are used in garlands, worship and celebrations.' },
  { icon: Handshake, text: 'You get guidance while growing and help with selling.' },
];

const support = [
  { icon: GraduationCap, title: 'Training', text: 'Learn how to grow jasmine.' },
  { icon: Wrench, title: 'Technical guidance', text: 'Get advice on caring for your plants.' },
  { icon: Store, title: 'Marketing help', text: 'Get help with selling your flowers.' },
];

const steps = [
  { icon: ClipboardList, title: 'Register', text: 'Sign up to join the project.' },
  { icon: Sprout, title: 'Get plants and guidance', text: 'Receive your plants and learn what to do.' },
  { icon: Flower2, title: 'Grow and care', text: 'Plant them and look after them.' },
  { icon: ShoppingBasket, title: 'Harvest and sell', text: 'Pick the flowers and take them to market.' },
];

const title = 'font-serif text-2xl font-semibold text-forest-green sm:text-3xl';
const lift =
  'transition duration-300 motion-safe:hover:-translate-y-1 hover:border-leaf-green hover:shadow-lg';
const iconBadge =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-light-green/50 text-forest-green';

export function JasmineOverview({ project }: JasmineOverviewProps) {
  const details = project.overview?.length ? project.overview : [project.description];

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* What is this project? */}
      <div>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <MotionReveal>
            <h2 className="font-serif text-3xl leading-tight font-semibold text-balance text-forest-green sm:text-5xl">
              Grow jasmine on 5 cents of land
            </h2>
            <h3 className="mt-6 text-lg font-semibold text-dark-green">What is this project?</h3>
            <p className="mt-2 max-w-prose text-base leading-relaxed text-charcoal sm:text-lg">
              A jasmine growing project for local families. You grow the plants, and the
              organisation supports you with training, guidance and selling.
            </p>
          </MotionReveal>
          <MaskedImage
            src={project.overviewImage || project.image}
            alt="Jasmine cultivation"
            aspectClassName="aspect-[4/3]"
            className="rounded-[2rem] shadow-xl"
            fallbackLabel="Jasmine"
          />
        </div>

        <dl className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }, i) => (
            <MotionReveal key={label} delay={i * 0.06}>
              <div className={`h-full rounded-3xl border border-natural-beige bg-white p-5 ${lift}`}>
                <span className={iconBadge}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <dt className="mt-4 text-sm text-charcoal/70">{label}</dt>
                <dd
                  className={`mt-1 font-serif font-semibold text-forest-green ${i < 2 ? 'text-3xl' : 'text-lg leading-snug'}`}
                >
                  {value}
                </dd>
              </div>
            </MotionReveal>
          ))}
        </dl>
      </div>

      {/* Why grow jasmine? Who can join? */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-[2rem] border border-natural-beige bg-white p-6 sm:p-9 lg:col-span-3">
          <h3 className={title}>Why grow jasmine?</h3>
          <ul className="mt-6 space-y-4">
            {reasons.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4 text-charcoal">
                <span className={iconBadge}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center rounded-[2rem] bg-dark-green p-6 text-white sm:p-9 lg:col-span-2">
          <Users className="h-10 w-10 text-light-green" aria-hidden="true" />
          <h3 className="mt-5 font-serif text-2xl font-semibold sm:text-3xl">Who can join?</h3>
          <p className="mt-3 text-lg leading-relaxed">
            Local households and homemakers.
          </p>
        </div>
      </div>

      {/* Support */}
      <div>
        <h3 className={title}>What support will you get?</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {support.map(({ icon: Icon, title: name, text }) => (
            <li
              key={name}
              className={`flex gap-4 rounded-3xl border border-transparent bg-light-green/30 p-5 md:flex-col ${lift}`}
            >
              <Icon className="h-7 w-7 shrink-0 text-forest-green" aria-hidden="true" />
              <div>
                <h4 className="font-semibold text-dark-green">{name}</h4>
                <p className="mt-1 text-charcoal/85">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Four steps: a line runs down on phones and across on desktop */}
      <div>
        <h3 className={title}>How does it work?</h3>
        <ol className="mt-8 grid gap-7 lg:grid-cols-4 lg:gap-6">
          {steps.map(({ icon: Icon, title: name, text }, i) => (
            <li key={name} className="relative grid">
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-14 -bottom-7 left-7 w-px bg-leaf-green/40 lg:top-7 lg:-right-6 lg:bottom-auto lg:left-14 lg:h-px lg:w-auto"
                />
              )}
              <MotionReveal delay={i * 0.08}>
                <div className="flex gap-4 lg:flex-col">
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest-green text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm text-charcoal/70">Step {i + 1}</p>
                    <h4 className="font-serif text-lg font-semibold text-forest-green">{name}</h4>
                    <p className="mt-1 text-charcoal/85">{text}</p>
                  </div>
                </div>
              </MotionReveal>
            </li>
          ))}
        </ol>
      </div>

      {/* Keeps the original project text available as a clean bullet-point grid */}
      <details className="group overflow-hidden rounded-2xl border border-natural-beige/80 bg-white shadow-xs">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-warm-ivory/60 sm:px-6 sm:py-5">
          <span className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-light-green/55 text-forest-green">
              <FileText className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-serif text-base font-semibold text-forest-green sm:text-lg">
                Read the full project details
              </span>
              <span className="block text-xs text-charcoal/65">
                {details.length} key points at a glance
              </span>
            </span>
          </span>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-natural-beige/80 bg-warm-ivory text-forest-green transition-colors group-hover:bg-forest-green group-hover:text-white">
            <ChevronDown
              className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </span>
        </summary>
        <div className="border-t border-natural-beige/70 bg-warm-ivory/40 p-4 sm:p-6">
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {details.map((paragraph, idx) => (
              <li
                key={paragraph}
                className={
                  details.length % 2 === 1 && idx === details.length - 1
                    ? 'flex items-start gap-3 rounded-xl border border-natural-beige/70 bg-white p-4 text-sm leading-relaxed text-charcoal/90 md:col-span-2'
                    : 'flex items-start gap-3 rounded-xl border border-natural-beige/70 bg-white p-4 text-sm leading-relaxed text-charcoal/90'
                }
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green"
                  aria-hidden="true"
                />
                <span>{paragraph}</span>
              </li>
            ))}
          </ul>
        </div>
      </details>
    </div>
  );
}
