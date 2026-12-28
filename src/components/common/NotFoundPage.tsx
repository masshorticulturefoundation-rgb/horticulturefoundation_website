import { ArrowLeft, Sprout } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';

interface NotFoundPageProps {
  title?: string;
  message?: string;
  backTo?: string;
  backLabel?: string;
}

export function NotFoundPage({
  title = 'Page Not Found',
  message = 'The page you are looking for does not exist or may have been moved.',
  backTo = '/',
  backLabel = 'Return to Home',
}: NotFoundPageProps) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-lg rounded-2xl border border-natural-beige/80 bg-white p-8 text-center shadow-sm sm:p-12">
          <span
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-light-green/50 text-forest-green"
            aria-hidden="true"
          >
            <Sprout className="h-7 w-7" />
          </span>
          <h1 className="mt-5 font-serif text-3xl font-semibold text-forest-green">
            {title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-charcoal/80">
            {message}
          </p>
          <div className="mt-8">
            <Button as="link" to={backTo} variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {backLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
