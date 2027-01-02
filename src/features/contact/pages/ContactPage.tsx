import { m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contactInfo } from '@/data/site/contact';
import { organization } from '@/data/site/organization';
import { organizationLocation } from '@/config/location';
import { siteImages } from '@/config/images';
import { PageBanner } from '@/components/layout/PageBanner';
import { SeoHead } from '@/components/common/SeoHead';
import { Container } from '@/components/layout/Container';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { OrganizationMap } from '@/components/location/OrganizationMap';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';

export function ContactPage() {
  const reduce = useReducedMotion();
  const subject = encodeURIComponent(`Enquiry — ${organization.name}`);
  const message = encodeURIComponent(`Hello ${organization.name}, I would like to connect with you.`);
  const { latitude, longitude, googleMapsUrl, addressLines } = organizationLocation;
  const directionsUrl =
    googleMapsUrl ||
    (latitude !== null && longitude !== null
      ? `https://www.google.com/maps/dir/?api=1&destination=${String(latitude)},${String(longitude)}`
      : null);

  const details = [
    { icon: Mail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}?subject=${subject}`, external: false },
    { icon: Phone, label: contactInfo.phoneLabel ?? 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s+/g, '')}`, external: false },
    ...(contactInfo.landline
      ? [{ icon: Phone, label: contactInfo.landlineLabel ?? 'Landline', value: contactInfo.landline, href: `tel:${contactInfo.landline.replace(/\s+/g, '')}`, external: false }]
      : []),
    ...(contactInfo.whatsapp
      ? [{ icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: `https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}?text=${message}`, external: true }]
      : []),
    ...(contactInfo.officeHours
      ? [
          {
            icon: Clock,
            label: 'Office Hours',
            value: contactInfo.officeHolidayNote
              ? `${contactInfo.officeHours} (${contactInfo.officeHolidayNote})`
              : contactInfo.officeHours,
            href: null,
            external: false,
          },
        ]
      : []),
    { icon: MapPin, label: 'Location', value: addressLines.join(', '), href: directionsUrl, external: true },
  ];

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Contact Mass Horticulture Foundation by phone, WhatsApp, or email, and find our registered office in Palakkad, Kerala."
      />
      <PageBanner
        title="Let’s Grow Together"
        backgroundImage={siteImages.contactBanner}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        marqueeItems={[
          'Direct Enquiries',
          `${contactInfo.phoneLabel ?? 'Phone'}: ${contactInfo.phone}`,
          ...(contactInfo.landline
            ? [`${contactInfo.landlineLabel ?? 'Landline'}: ${contactInfo.landline}`]
            : []),
          contactInfo.email,
          'Palakkad, Kerala',
        ]}
      />

      <section className="overflow-x-clip bg-white py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-14">
            <div className="min-w-0 lg:col-span-5">
              <MotionReveal>
                <span className="inline-flex items-center gap-2 rounded-lg border border-natural-beige px-3 py-1.5 text-xs font-semibold text-forest-green">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Contact
                </span>
                <h2 className="mt-5 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-5xl lg:text-4xl xl:text-5xl">
                  How can we help you today?
                </h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-charcoal/70">
                  Our team is just a message or call away.
                </p>
              </MotionReveal>

              <ul className="mt-8 grid gap-2 md:grid-cols-2 lg:grid-cols-1">
                {details.map(({ icon: Icon, label, value, href, external }, index) => {
                  const content = (
                    <>
                      <span aria-hidden="true" className="flex h-11 w-11 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-light-green/40 text-forest-green transition-colors duration-300 group-hover:bg-dark-green group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-charcoal/60">{label}:</span>
                        <span className="block font-semibold text-charcoal [overflow-wrap:anywhere]">{value}</span>
                      </span>
                      {href && (
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-forest-green transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                      )}
                    </>
                  );
                  const row = 'flex items-center gap-3 rounded-2xl p-2 h-full sm:gap-4 sm:pr-4';

                  return (
                    <m.li
                      key={label}
                      initial={reduce ? false : { opacity: 0, x: -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_EDITORIAL }}
                    >
                      {href ? (
                        <a
                          href={href}
                          target={external ? '_blank' : undefined}
                          rel={external ? 'noopener noreferrer' : undefined}
                          className={`group ${row} transition-colors duration-300 hover:bg-warm-ivory focus-visible:outline-2 focus-visible:outline-forest-green`}
                        >
                          {content}
                        </a>
                      ) : (
                        <div className={row}>{content}</div>
                      )}
                    </m.li>
                  );
                })}
              </ul>

              {contactInfo.socialLinks.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-x-5 text-sm">
                  {contactInfo.socialLinks.map((social) => (
                    <a key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" className="py-2 font-semibold text-forest-green hover:underline">
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Map takes the place of the form */}
            <MotionReveal direction="right" delay={0.1} className="min-w-0 lg:col-span-7">
              <div id="office-location" className="h-full scroll-mt-24 rounded-3xl border border-natural-beige/70 bg-warm-ivory/60 p-2 sm:p-4">
                <div className="h-72 overflow-hidden rounded-2xl sm:h-96 md:h-[28rem] lg:h-full lg:min-h-[30rem] [&_iframe]:!h-full [&_iframe]:!w-full [&>*]:!h-full [&>*]:!w-full [&>*]:!rounded-none [&>*]:!border-0">
                  <OrganizationMap location={organizationLocation} />
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>
    </>
  );
}