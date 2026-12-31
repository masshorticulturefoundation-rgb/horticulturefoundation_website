import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import { ArrowRight, Leaf, Menu, X } from 'lucide-react';
import { mainNavigation, navCta } from '@/data/site/navigation';
import { organization } from '@/data/site/organization';
import { siteImages } from '@/config/images';
import { EASE_EDITORIAL } from '@/lib/motion';
import { prefetchRoute } from '@/app/router';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/layout/Container';
import { optimizeCloudinaryUrl } from '@/utils/cloudinary-url';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-natural-beige/60 bg-white shadow-2xs">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-green sm:gap-3"
          >
            {siteImages.logo ? (
              <img
                src={optimizeCloudinaryUrl(siteImages.logo, { width: 160, crop: 'limit' })}
                alt={`${organization.name} logo`}
                className="h-12 w-12 shrink-0 rounded-full object-contain sm:h-14 sm:w-14"
                width={56}
                height={56}
              />
            ) : (
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-light-green/60 text-forest-green sm:h-14 sm:w-14"
                aria-hidden="true"
              >
                <Leaf className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
            )}
            <div className="min-w-0 leading-tight">
              <span className="block font-serif text-sm font-semibold text-forest-green sm:text-lg">
                {organization.name}
              </span>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onMouseEnter={() => {
                  prefetchRoute(item.to);
                }}
                onFocus={() => {
                  prefetchRoute(item.to);
                }}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-dark-green'
                      : 'text-charcoal/80 hover:text-forest-green',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <m.span
                        layoutId="nav-active-pill"
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="absolute inset-0 rounded-full bg-light-green/60"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            <Button as="link" to={navCta.to} variant="secondary" size="md">
              {navCta.label}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-natural-beige text-forest-green transition-colors hover:bg-warm-ivory lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => {
              setMobileOpen(true);
            }}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-xs lg:hidden"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }}
          >
            <m.div
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
              className="ml-auto flex h-full w-full max-w-xs flex-col bg-white p-6 shadow-xl"
              onClick={(event) => {
                event.stopPropagation();
              }}
            >
              <div className="flex items-center justify-between border-b border-natural-beige/60 pb-4">
                <span className="font-serif text-lg font-semibold text-forest-green">
                  {organization.name}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-charcoal hover:bg-warm-ivory"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    setMobileOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation links"
                className="mt-6 flex flex-1 flex-col gap-1.5"
              >
                {mainNavigation.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                        isActive
                          ? 'bg-light-green/50 text-dark-green'
                          : 'text-charcoal hover:bg-warm-ivory hover:text-forest-green',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="border-t border-natural-beige/60 pt-4">
                <Button
                  as="link"
                  to={navCta.to}
                  variant="secondary"
                  size="lg"
                  className="w-full"
                >
                  {navCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
