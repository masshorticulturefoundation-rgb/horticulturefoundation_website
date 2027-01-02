import { Link } from 'react-router-dom';
import { Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { mainNavigation } from '@/data/site/navigation';
import { organization } from '@/data/site/organization';
import { contactInfo } from '@/data/site/contact';
import { groups } from '@/data/groups/groups';
import { Container } from '@/components/layout/Container';

export function Footer() {
  const publishedGroups = groups.filter((group) => group.isPublished);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/15 bg-dark-green text-warm-ivory">
      <Container className="py-8 sm:py-11 lg:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4 lg:gap-10">
          <div className="col-span-2 space-y-2.5 lg:col-span-1 lg:space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full bg-light-green/20 text-light-green lg:h-9 lg:w-9"
                aria-hidden="true"
              >
                <Leaf className="h-4 w-4 lg:h-5 lg:w-5" />
              </span>
              <span className="font-serif text-base font-semibold text-white lg:text-lg">
                {organization.name}
              </span>
            </Link>
            <p className="text-[11px] font-medium tracking-[0.15em] text-light-green uppercase lg:text-xs">
              {organization.tagline}
            </p>
            <p className="line-clamp-2 text-xs leading-relaxed text-warm-ivory/80 sm:line-clamp-none sm:text-sm">
              {organization.description}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-sm font-semibold text-white lg:text-base">
              Quick Links
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-xs text-warm-ivory/80 sm:text-sm lg:mt-4 lg:space-y-2.5">
              {mainNavigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-light-green"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-sm font-semibold text-white lg:text-base">
              Community Groups
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-xs text-warm-ivory/80 sm:text-sm lg:mt-4 lg:space-y-2.5">
              {publishedGroups.map((group) => (
                <li key={group.id}>
                  <Link
                    to={`/gallery/groups/${group.slug}`}
                    className="transition-colors hover:text-light-green"
                  >
                    {group.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="font-serif text-sm font-semibold text-white lg:text-base">
              Contact Us
            </h2>
            <ul className="mt-2.5 space-y-2 text-xs text-warm-ivory/80 sm:text-sm lg:mt-4 lg:space-y-3">
              {contactInfo.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-light-green"
                    aria-hidden="true"
                  />
                  <span>{contactInfo.address}</span>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-light-green"
                  aria-hidden="true"
                />
                <div>
                  {contactInfo.phoneLabel && (
                    <span className="block text-[11px] text-warm-ivory/65">
                      {contactInfo.phoneLabel}
                    </span>
                  )}
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                    className="transition-colors hover:text-light-green"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
              </li>
              {contactInfo.landline && (
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-light-green"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[11px] text-warm-ivory/65">
                      {contactInfo.landlineLabel ?? 'Landline'}
                    </span>
                    <a
                      href={`tel:${contactInfo.landline.replace(/\s+/g, '')}`}
                      className="transition-colors hover:text-light-green"
                    >
                      {contactInfo.landline}
                    </a>
                  </div>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-light-green"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="break-all transition-colors hover:text-light-green"
                >
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-4 text-center text-xs text-warm-ivory/70 sm:mt-10 sm:flex-row sm:pt-5 sm:text-left lg:mt-12 lg:pt-6">
          <p>
            © {currentYear} {organization.name}. All rights reserved.
          </p>
          <p className="hidden sm:block">{organization.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
