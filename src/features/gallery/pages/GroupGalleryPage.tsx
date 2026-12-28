import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { groups } from '@/data/groups/groups';
import { siteImages } from '@/config/images';
import { PageBanner } from '@/components/layout/PageBanner';
import { SeoHead } from '@/components/common/SeoHead';
import { Container } from '@/components/layout/Container';
import { NotFoundPage } from '@/components/common/NotFoundPage';
import { Button } from '@/components/ui/Button';
import { GalleryView } from '@/features/gallery/components/GalleryView';

export function GroupGalleryPage() {
  const { groupSlug } = useParams<{ groupSlug: string }>();
  const group = groups.find(
    (item) => item.isPublished && item.slug === groupSlug,
  );

  if (!group) {
    return (
      <NotFoundPage
        title="Group Gallery Not Found"
        message="The requested community group gallery could not be found."
        backTo="/groups"
        backLabel="Back to Community Groups"
      />
    );
  }

  return (
    <>
      <SeoHead
        title={`${group.name} Gallery`}
        description={group.description}
        image={group.image || undefined}
      />
      <PageBanner
        title={group.name}
        backgroundImage={group.image || siteImages.galleryBanner}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Groups', to: '/groups' },
          { label: group.name },
        ]}
        marqueeItems={[
          group.name,
          'Community Activities',
          'Field Photographs',
          'Mass Horticulture Foundation',
        ]}
      />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Button as="link" to="/groups" variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Community Groups
            </Button>
            <Button as="link" to="/gallery" variant="outline" size="sm">
              View Full Gallery
            </Button>
          </div>

          <GalleryView tag={group.galleryTag} categoryLabel={group.name} />
        </Container>
      </section>
    </>
  );
}
