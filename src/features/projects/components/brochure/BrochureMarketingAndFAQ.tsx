import { useState } from 'react';
import {
  ArrowRight,
  BadgeIndianRupee,
  Banknote,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Coins,
  HandCoins,
  Info,
  MapPin,
  Phone,
  Receipt,
  ShieldAlert,
  Store,
  TrendingUp,
  Truck,
  Users,
} from 'lucide-react';
import type { BrochureProjectDetails, Project } from '@/types';
import { Container } from '@/components/layout/Container';
import { MaskedImage } from '@/components/motion/MaskedImage';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

export function MarketingProcess({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  const { marketingAndPayment } = brochure;

  return (
    <section id="sell" className="scroll-mt-24 bg-white py-14 sm:py-20">
      <Container>
        <div className="grid gap-6 md:grid-cols-3">
          <MotionReveal>
            <div className="flex h-full flex-col rounded-2xl border border-natural-beige/80 bg-warm-ivory/50 p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-green/60 text-forest-green">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-forest-green">
                {marketingAndPayment.collectionHeading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                {marketingAndPayment.collectionDescription}
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06}>
            <div className="flex h-full flex-col rounded-2xl border border-natural-beige/80 bg-warm-ivory/50 p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-green/60 text-forest-green">
                <Store className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-forest-green">
                {marketingAndPayment.marketingHeading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                {marketingAndPayment.marketingDescription}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
                {marketingAndPayment.marketRouteReference}
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <div className="flex h-full flex-col rounded-2xl border border-natural-beige/80 bg-dark-green p-6 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-green/20 text-light-green">
                <Banknote className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                {marketingAndPayment.paymentHeading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-ivory/85">
                {marketingAndPayment.paymentDescription}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-light-green/85">
                {marketingAndPayment.paymentCycleReference}
              </p>
            </div>
          </MotionReveal>
        </div>

        {/* 5-Step Flow */}
        <MotionReveal delay={0.1} className="mt-8">
          <div className="rounded-[2rem] border border-natural-beige/80 bg-warm-ivory/55 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-leaf-green uppercase">
              Collection to Payment Flow
            </p>
            <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {marketingAndPayment.processSteps.map((step, idx) => (
                <li
                  key={step.title}
                  className="group relative flex flex-col rounded-2xl border border-natural-beige/70 bg-white p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest-green text-xs font-semibold text-white">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {idx < marketingAndPayment.processSteps.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-leaf-green/70 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h4 className="mt-3 font-serif text-base font-semibold text-forest-green">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal/80">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}

export function IncomeBreakdown({
  project,
  brochure,
}: {
  project: Project;
  brochure: BrochureProjectDetails;
}) {
  const { income } = brochure;

  return (
    <section
      id="income"
      className="scroll-mt-24 border-t border-natural-beige/60 bg-warm-ivory py-14 sm:py-20"
    >
      <Container>
        {/* Cinematic cover image banner with overlay heading (matching Growing Support. Lasting Outcomes.) */}
        <MotionReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-dark-green shadow-lg">
            <ParallaxImage
              className="h-64 w-full sm:h-80 lg:h-[26rem]"
              offset={26}
            >
              <MaskedImage
                src={project.incomeImage}
                alt={`${project.title} — ${income.heading}`}
                aspectClassName="h-64 sm:h-80 lg:h-[26rem]"
                width={1400}
                sizes="100vw"
                fallbackLabel={income.heading}
              />
            </ParallaxImage>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-green/85 via-dark-green/25 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-6 text-white sm:flex-row sm:items-end sm:p-9 lg:p-11">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-dark-green/50 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-light-green uppercase backdrop-blur-xs">
                  <HandCoins className="h-3.5 w-3.5" aria-hidden="true" />
                  Financial Overview
                </p>
                <h2 className="mt-3 font-serif text-2xl leading-tight font-semibold text-white sm:text-3xl lg:text-4xl">
                  {income.heading}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-warm-ivory/90 sm:text-sm">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-xs">
                  {income.dailyObjectiveValue} Objective
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-xs">
                  {income.priceRangeValue}
                </span>
              </div>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          <MotionReveal>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-forest-green/20 bg-white p-6 shadow-xs sm:p-7">
              <span
                className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-light-green/55 text-forest-green ring-1 ring-forest-green/10"
                aria-hidden="true"
              >
                <HandCoins className="h-7 w-7" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-leaf-green uppercase">
                  Stated Objective
                </p>
                <p className="mt-1.5 font-serif text-3xl font-semibold text-dark-green sm:text-4xl">
                  {income.dailyObjectiveValue}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  {income.dailyObjectiveNote}
                </p>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-natural-beige/80 bg-white p-6 shadow-xs sm:p-7">
              <span
                className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-light-green/45 text-forest-green ring-1 ring-forest-green/10"
                aria-hidden="true"
              >
                <TrendingUp className="h-7 w-7" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-leaf-green uppercase">
                  Indicative Market Range
                </p>
                <p className="mt-1.5 font-serif text-3xl font-semibold text-dark-green sm:text-4xl">
                  {income.priceRangeValue}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  {income.priceRangeNote}
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>

        {/* Formulas & Expenses */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-5">
            <div className="h-full rounded-2xl bg-dark-green p-6 text-white sm:p-7">
              <div className="flex items-center gap-2 text-light-green">
                <Calculator className="h-5 w-5" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.16em] uppercase">
                  How Income Is Calculated
                </p>
              </div>
              <div className="mt-5 space-y-4">
                {income.formulas.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-xl border border-white/15 bg-white/5 p-4"
                  >
                    <p className="text-xs font-semibold text-light-green uppercase">
                      {f.label}
                    </p>
                    <p className="mt-1 font-serif text-base text-white">
                      {f.formula}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-natural-beige/80 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-forest-green">
                <Receipt className="h-5 w-5 text-leaf-green" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold">
                  {income.expensesHeading}
                </h3>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {income.expenses.map((expense) => (
                  <li
                    key={expense}
                    className="flex items-start gap-2.5 rounded-xl bg-warm-ivory/65 px-3.5 py-2.5 text-sm text-charcoal/85"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green"
                      aria-hidden="true"
                    />
                    <span>{expense}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </div>

        {/* Illustrative Table */}
        <MotionReveal delay={0.1} className="mt-6">
          <div className="overflow-hidden rounded-2xl border border-natural-beige/80 bg-white">
            <div className="flex items-center gap-2.5 border-b border-natural-beige/70 px-6 py-4">
              <Coins className="h-5 w-5 text-leaf-green" aria-hidden="true" />
              <h3 className="font-serif text-lg font-semibold text-forest-green">
                {income.examplesHeading}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-warm-ivory/75 text-xs font-semibold tracking-wider text-charcoal/70 uppercase">
                  <tr>
                    <th className="px-6 py-3">Quantity Sold</th>
                    <th className="px-6 py-3">Rate per kg</th>
                    <th className="px-6 py-3">Gross Sales Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-natural-beige/60">
                  {income.examples.map((row) => (
                    <tr key={row.rate}>
                      <td className="px-6 py-3.5 font-medium text-charcoal">
                        {row.quantity}
                      </td>
                      <td className="px-6 py-3.5 text-charcoal/85">
                        {row.rate}
                      </td>
                      <td className="px-6 py-3.5 font-serif text-base font-semibold text-forest-green">
                        <span className="inline-flex items-center gap-1.5">
                          <BadgeIndianRupee
                            className="h-4 w-4 text-leaf-green"
                            aria-hidden="true"
                          />
                          {row.grossSales}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="flex items-start gap-2 border-t border-natural-beige/70 bg-warm-ivory/50 px-6 py-3.5 text-xs leading-relaxed text-charcoal/75">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf-green" aria-hidden="true" />
              <span>{income.examplesDisclaimer}</span>
            </p>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}

export function ProjectBenefits({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  const { beneficiaries, benefitsAndObjectives } = brochure;

  return (
    <section className="border-t border-natural-beige/60 bg-white py-14 sm:py-20">
      <Container>
        {/* Who Can Join */}
        <MotionReveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-leaf-green uppercase">
            Participants
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-forest-green sm:text-4xl">
            {beneficiaries.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/80 sm:text-base">
            {beneficiaries.intro}
          </p>
        </MotionReveal>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {beneficiaries.groups.map((group, idx) => (
            <MotionReveal key={group.title} delay={idx * 0.05}>
              <div className="flex h-full items-start gap-3.5 rounded-2xl border border-natural-beige/80 bg-warm-ivory/45 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-light-green/55 text-forest-green">
                  <Users className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-base font-semibold text-forest-green">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/80">
                    {group.description}
                  </p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>

        <p className="mt-4 flex items-start gap-2 text-xs text-charcoal/70">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf-green" aria-hidden="true" />
          <span>{beneficiaries.eligibilityNote}</span>
        </p>

        {/* Benefits & Objectives */}
        <MotionReveal delay={0.1} className="mt-12">
          <div className="rounded-[2rem] bg-light-green/30 p-6 sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-forest-green sm:text-3xl">
              {benefitsAndObjectives.heading}
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {benefitsAndObjectives.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-forest-green/10 bg-white/90 p-4 text-sm leading-snug text-charcoal/90"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}

export function ProjectFAQ({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-warm-ivory py-14 sm:py-20">
      <Container>
        <MotionReveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-leaf-green uppercase">
            Questions
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-forest-green sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </MotionReveal>

        <div className="mt-7 divide-y divide-natural-beige/80 overflow-hidden rounded-2xl border border-natural-beige/80 bg-white">
          {brochure.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setOpenIndex(isOpen ? null : idx);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-warm-ivory/50 sm:px-6 sm:py-5"
                >
                  <span className="font-serif text-base font-semibold text-forest-green sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 text-leaf-green transition-transform duration-200',
                      isOpen && 'rotate-180',
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-natural-beige/50 bg-warm-ivory/35 px-5 py-4 text-sm leading-relaxed text-charcoal/85 sm:px-6 sm:text-base">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function ProjectContact({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  const { organisation, disclaimer } = brochure;

  return (
    <section
      id="contact-project"
      className="scroll-mt-24 border-t border-natural-beige/60 bg-white py-14 sm:py-20"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7">
            <div className="h-full rounded-[2rem] bg-dark-green p-6 text-white sm:p-9">
              <p className="text-xs font-semibold tracking-[0.18em] text-light-green uppercase">
                Contact Organisation
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-white">
                Contact {organisation.name}
              </h2>
              <p className="mt-2 text-sm text-light-green/85">
                {organisation.coordinatorRoleLabel}
              </p>

              <address className="mt-6 flex items-start gap-3 not-italic text-sm leading-relaxed text-warm-ivory/90 sm:text-base">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-light-green" aria-hidden="true" />
                <div>
                  {organisation.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </address>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  as="a"
                  href={`tel:${organisation.phone.replace(/\s+/g, '')}`}
                  variant="accent"
                  size="lg"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Chief Project Coordinator: {organisation.phone}
                </Button>
                {organisation.landline && (
                  <Button
                    as="a"
                    href={`tel:${organisation.landline.replace(/\s+/g, '')}`}
                    variant="outline"
                    size="lg"
                    className="border-white/40 text-white hover:border-white hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Landline: {organisation.landline}
                  </Button>
                )}
                <Button
                  as="link"
                  to="/contact"
                  variant="outline"
                  size="lg"
                  className="border-white/40 text-white hover:border-white hover:bg-white/10"
                >
                  Foundation Contact
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-center rounded-[2rem] border border-natural-beige/80 bg-warm-ivory/75 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-forest-green">
                <ShieldAlert className="h-5 w-5 shrink-0 text-leaf-green" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold">
                  {disclaimer.heading}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/85">
                {disclaimer.text}
              </p>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
