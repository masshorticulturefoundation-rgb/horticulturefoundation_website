import { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { RouteFallback } from '@/components/common/RouteFallback';

const loadHomePage = () => import('@/features/home/pages/HomePage');
const loadAboutPage = () => import('@/features/about/pages/AboutPage');
const loadProjectsPage = () => import('@/features/projects/pages/ProjectsPage');
const loadProjectDetailPage = () =>
  import('@/features/projects/pages/ProjectDetailPage');
const loadGroupsPage = () => import('@/features/groups/pages/GroupsPage');
const loadGalleryPage = () => import('@/features/gallery/pages/GalleryPage');
const loadGroupGalleryPage = () =>
  import('@/features/gallery/pages/GroupGalleryPage');
const loadContactPage = () => import('@/features/contact/pages/ContactPage');

const routePrefetchers: Partial<Record<string, () => Promise<unknown>>> = {
  '/': loadHomePage,
  '/about': loadAboutPage,
  '/projects': loadProjectsPage,
  '/groups': loadGroupsPage,
  '/gallery': loadGalleryPage,
  '/contact': loadContactPage,
};

export function prefetchRoute(path: string): void {
  const loader = routePrefetchers[path];
  if (loader) {
    void loader();
  }
}

const HomePage = lazy(() =>
  loadHomePage().then((m) => ({
    default: m.HomePage,
  })),
);

const AboutPage = lazy(() =>
  loadAboutPage().then((m) => ({
    default: m.AboutPage,
  })),
);

const ProjectsPage = lazy(() =>
  loadProjectsPage().then((m) => ({
    default: m.ProjectsPage,
  })),
);

const ProjectDetailPage = lazy(() =>
  loadProjectDetailPage().then((m) => ({
    default: m.ProjectDetailPage,
  })),
);

const GroupsPage = lazy(() =>
  loadGroupsPage().then((m) => ({
    default: m.GroupsPage,
  })),
);

const GalleryPage = lazy(() =>
  loadGalleryPage().then((m) => ({
    default: m.GalleryPage,
  })),
);

const GroupGalleryPage = lazy(() =>
  loadGroupGalleryPage().then((m) => ({
    default: m.GroupGalleryPage,
  })),
);

const ContactPage = lazy(() =>
  loadContactPage().then((m) => ({
    default: m.ContactPage,
  })),
);

const NotFoundPage = lazy(() =>
  import('@/components/common/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  })),
);

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>;
}

export const routes = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      {
        path: 'about',
        element: withSuspense(<AboutPage />),
      },
      {
        path: 'projects',
        element: withSuspense(<ProjectsPage />),
      },
      {
        path: 'projects/:slug',
        element: withSuspense(<ProjectDetailPage />),
      },
      {
        path: 'groups',
        element: withSuspense(<GroupsPage />),
      },
      {
        path: 'gallery',
        element: withSuspense(<GalleryPage />),
      },
      {
        path: 'gallery/groups/:groupSlug',
        element: withSuspense(<GroupGalleryPage />),
      },
      {
        path: 'contact',
        element: withSuspense(<ContactPage />),
      },
      {
        path: '*',
        element: withSuspense(<NotFoundPage />),
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
