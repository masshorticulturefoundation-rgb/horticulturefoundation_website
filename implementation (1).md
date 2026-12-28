# Mass Horticulture Foundation Website

## Implementation Specification

**Document:** `implementation.md`\
**Project:** Mass Horticulture Foundation Website\
**Status:** Implementation baseline\
**Primary reference:** Client-provided multi-page website design
reference\
**Audience:** Antigravity AI Agent, developers, project reviewers

------------------------------------------------------------------------

## 1. Purpose

This document defines the implementation requirements, architecture,
development sequence, quality standards, and acceptance criteria for the
Mass Horticulture Foundation website.

The website is an informational website for presenting the organization,
its verified projects, community groups, activities, image galleries,
and contact information.

The attached design reference is the primary visual direction. It must
guide the layout, composition, typography hierarchy, colors, spacing,
and image treatment. It is not an authoritative source for
organizational facts. Do not copy illustrative statistics, project
names, claims, or contact details from the reference unless the client
separately confirms them.

### 1.1 Project goals

-   Establish a professional online presence for the organization.
-   Explain the organization's purpose, mission, vision, and activities
    using client-approved content.
-   Present only verified current projects.
-   Introduce the organization's community groups.
-   Display general and group-specific photographs.
-   Make gallery updates straightforward through Cloudinary, without
    editing frontend code for every new gallery photograph.
-   Provide clear contact actions.
-   Keep the system simple to maintain and extend.

### 1.2 Out of scope

The initial release must not include:

-   E-commerce or product catalogue functionality.
-   Online payments, bookings, or memberships.
-   Admin dashboard or CMS.
-   User registration or authentication.
-   Project management dashboard.
-   Database of any kind.
-   Supabase, Firebase, PostgreSQL, MySQL, or MongoDB.
-   A custom backend API unless a specific requirement cannot be
    implemented securely without one and the client approves the change.

------------------------------------------------------------------------

## 2. Approved Technology Stack

  Area                         Technology
  ---------------------------- -----------------------------------
  Frontend framework           React
  Build tool                   Vite
  Language                     TypeScript
  Styling                      Tailwind CSS
  Routing                      React Router
  Icons                        Lucide React
  Image hosting and delivery   Cloudinary
  Hosting                      Vercel or Netlify, to be selected
  Version control              Git and GitHub

Use stable, mutually compatible package versions. Do not add libraries
without a clear implementation need.

### 2.1 Architecture constraints

The approved baseline is:

**React + Vite + TypeScript + Tailwind CSS + Cloudinary**

There is no application database and no admin dashboard.

Cloudinary is used for image hosting and delivery. It is not a database
or a general-purpose CMS.

If a feature requires a server-side component, secret credentials, or an
external service beyond this stack, document the reason and request
approval before implementing it.

------------------------------------------------------------------------

## 3. Website Information Architecture

The website must contain the following public pages:

1.  Home
2.  About Us
3.  Our Projects
4.  Groups
5.  Gallery
6.  Contact Us

Recommended routes:

  Page                       Route
  -------------------------- ------------------------------------
  Home                       `/`
  About Us                   `/about`
  Our Projects               `/projects`
  Project detail             `/projects/:slug`
  Groups                     `/groups`
  General gallery            `/gallery`
  SHG gallery                `/gallery/groups/shg`
  JLG gallery                `/gallery/groups/jlg`
  Farmers Club gallery       `/gallery/groups/farmers-club`
  Women Horti Club gallery   `/gallery/groups/women-horti-club`
  Contact Us                 `/contact`
  Not found                  `*`

Use a shared navigation bar and footer across all pages.

### 3.1 Global navigation

Navigation items:

-   Home
-   About Us
-   Our Projects
-   Groups
-   Gallery
-   Contact
-   Get in Touch CTA

Requirements:

-   Desktop horizontal navigation.
-   Accessible mobile navigation.
-   Active route indication.
-   Keyboard operation.
-   Appropriate focus states.
-   Logo linked to the home page.
-   Avoid layout shifts when the menu opens.

------------------------------------------------------------------------

## 4. Visual Design Specification

### 4.1 Design direction

Create a refined, nature-inspired, editorial website for an agricultural
and horticultural organization.

The design must be close to the attached reference in overall visual
language:

-   Warm ivory backgrounds.
-   Deep forest-green navigation and CTA elements.
-   Large, high-quality agricultural photography.
-   Elegant serif display headings.
-   Clean sans-serif body text.
-   Carefully balanced whitespace.
-   Subtle borders and shadows.
-   Consistent image ratios.
-   Compact, clear feature cards.
-   Restrained transitions and motion.

Do not create a generic template appearance.

### 4.2 Suggested design tokens

  Token           Value
  --------------- -----------
  Forest green    `#234B36`
  Dark green      `#123D25`
  Leaf green      `#66845C`
  Light green     `#DCECB9`
  Warm ivory      `#F6F4EA`
  Natural beige   `#D8CBAA`
  Charcoal        `#292E29`
  White           `#FFFFFF`

Treat these as initial design tokens. Keep them centralized so they can
be adjusted consistently.

### 4.3 Typography

Use:

-   A complementary serif font for major headings.
-   A modern sans-serif font for body text, labels, buttons, and
    navigation.

Possible choices include DM Sans or Manrope for sans-serif text and a
suitable editorial serif for headings.

Typography requirements:

-   Clear heading hierarchy.
-   Comfortable body line height.
-   Readable mobile font sizes.
-   Consistent font weights.
-   Avoid excessively small navigation and caption text.

### 4.4 Layout and spacing

-   Use a consistent centered content container.
-   Suggested maximum content width: approximately 1200--1280px.
-   Use a consistent spacing scale.
-   Maintain consistent card padding and gaps.
-   Avoid horizontal overflow at all supported widths.
-   Use responsive grids rather than fixed-width layouts.

### 4.5 Motion

Use subtle transitions for:

-   Buttons.
-   Navigation.
-   Cards.
-   Gallery interactions.
-   Lightbox opening and closing.

Respect `prefers-reduced-motion`. Do not add unnecessary
scroll-triggered animation.

------------------------------------------------------------------------

## 5. Page-Level Requirements

### 5.1 Home page

The home page should follow the composition of the reference image.

Recommended section order:

1.  Navbar
2.  Hero
3.  Key focus areas
4.  About introduction
5.  Featured projects
6.  Community groups
7.  Gallery preview
8.  Contact CTA
9.  Footer

#### Hero

-   Large agricultural hero photograph.
-   Dark overlay or gradient only as needed for readable text.
-   Organization-focused headline.
-   Short client-approved introduction.
-   Explore Our Projects CTA.
-   Optional video CTA only if the client supplies a real video and
    destination.

#### Focus areas

Display four feature blocks:

-   Sustainable Agriculture
-   Community Development
-   Floriculture Development
-   Farmer Support

Use suitable Lucide icons. These are thematic labels and must not be
presented as certified programs unless verified.

#### About preview

-   Organization photograph.
-   Short verified introduction.
-   Learn More link.
-   Vision highlight only when approved vision content is supplied.

#### Featured projects

-   Display only verified projects.
-   Use reusable project cards.
-   If there is one project, design the section to look intentional with
    one card.
-   Do not invent projects to fill empty space.

#### Community preview

Display:

-   SHG
-   JLG
-   Farmers Club
-   Women Horti Club

Use client-provided descriptions and photographs where available.

#### Gallery preview

Show a small selection of recent or representative images from the
dynamic gallery source. Include a link to the full gallery.

### 5.2 About Us page

Include only content supplied or approved by the organization:

-   Page banner and heading.
-   Breadcrumbs.
-   Organization overview.
-   History, if supplied.
-   Mission.
-   Vision.
-   Objectives.
-   Approach and activities.
-   Farmer and community participation.
-   Relevant photographs.

Do not invent registration details, achievements, dates, official
claims, or organizational history.

### 5.3 Our Projects page

Create a responsive grid of reusable project cards.

Each card may contain:

-   Project image.
-   Project title.
-   Short description.
-   Optional verified status.
-   Learn More link.

Each project must have a dedicated detail route at `/projects/:slug`.

#### Project detail template

Support these optional sections:

-   Hero image.
-   Title.
-   Introduction.
-   Location, if supplied.
-   Start year, if supplied.
-   Status, if verified.
-   Objectives.
-   Activities.
-   Project photographs.
-   Additional verified information.

Do not render headings for missing or empty sections.

#### Project data management

Project information must be stored in a typed central data file, not
scattered across components.

Recommended location:

`src/features/projects/data/projects.ts`

Example type:

``` ts
export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  isPublished: boolean;
  location?: string;
  startYear?: number;
  status?: "ongoing" | "completed";
  objectives?: string[];
  activities?: string[];
  gallery?: string[];
}
```

The example is a schema only. Do not create fictitious project records.

Adding a project must require adding a valid data entry, not building a
new page component.

Unknown project slugs must show a designed not-found state.

### 5.4 Groups page

Display the four known group categories:

-   SHG
-   JLG
-   Farmers Club
-   Women Horti Club

Each group card may contain:

-   Group name.
-   Short approved description.
-   Representative photograph.
-   View Gallery link.

Group data must be stored centrally in a typed configuration file so
additional groups can be added later without duplicating page
components.

Do not invent group counts, member counts, locations, achievements, or
office bearers.

### 5.5 Gallery page

The gallery is a key feature and must support dynamic image discovery
from Cloudinary.

Required functionality:

-   General gallery.
-   Category filters.
-   Responsive image grid.
-   Image lightbox.
-   Next and previous controls.
-   Captions or alt text where available.
-   Lazy loading.
-   Loading state.
-   Empty state.
-   Error state.
-   Keyboard-accessible controls.

Suggested filter categories:

-   All
-   General Activities
-   SHG
-   JLG
-   Farmers Club
-   Women Horti Club

The gallery must not require adding a new image URL to a React array for
every uploaded photograph.

### 5.6 Group galleries

Each group must reuse the same gallery implementation and display only
its relevant photographs.

Recommended routes:

-   `/gallery/groups/shg`
-   `/gallery/groups/jlg`
-   `/gallery/groups/farmers-club`
-   `/gallery/groups/women-horti-club`

Do not duplicate gallery components for each group.

### 5.7 Contact page

Include:

-   Page banner.
-   Office address.
-   Phone number.
-   WhatsApp contact.
-   Email address.
-   Google Maps link or embed, if provided.
-   Social links, if provided.
-   Clear contact actions.

Because the approved architecture has no backend, do not create a form
that falsely claims to store or submit enquiries.

Use an appropriate `mailto:` or WhatsApp link, or request approval for a
real third-party form integration.

------------------------------------------------------------------------

## 6. Cloudinary Image Management

### 6.1 Image categories

Cloudinary will store:

1.  Organization logo.
2.  Website banners.
3.  About section images.
4.  Project images.
5.  General gallery images.
6.  Group photographs.

### 6.2 Recommended folder structure

``` text
mass-horticulture/
├── logo/
│   └── organization-logo
├── banners/
│   ├── home-banner
│   └── about-banner
├── projects/
│   └── [project-assets]
├── gallery/
│   └── [general-gallery-assets]
└── groups/
    ├── shg/
    ├── jlg/
    ├── farmers-club/
    └── women-horti-club/
```

Cloudinary folders are organizational locations. Do not assume that
folder contents are automatically discoverable by a browser.

### 6.3 Static image configuration

Static assets such as the logo, banners, About images, and project cover
images can use centrally maintained Cloudinary delivery URLs.

Recommended file:

`src/config/images.ts`

Example:

``` ts
export const siteImages = {
  logo: "CLOUDINARY_DELIVERY_URL",
  homeHero: "CLOUDINARY_DELIVERY_URL",
  aboutHero: "CLOUDINARY_DELIVERY_URL",
};
```

These are placeholders. Replace them only with actual client Cloudinary
URLs.

Do not scatter static image URLs throughout the application.

### 6.4 Dynamic gallery discovery -- mandatory investigation

The client expects to upload gallery photographs to Cloudinary and have
them appear on the website without editing frontend code for each new
photograph.

This requirement must be proven technically before implementation is
considered complete.

Investigate the Cloudinary Image List / tagged asset listing mechanism
and confirm:

-   Whether the relevant feature is enabled for the client's Cloudinary
    account.
-   Whether tagged assets can be listed through an accessible delivery
    endpoint.
-   Whether the required access settings permit public read access to
    those lists.
-   What response format is returned.
-   Whether listing updates are cached and how quickly new images become
    visible.
-   Whether the mechanism exposes only the intended public assets.
-   Whether the approach works in the deployed production environment.

Use a consistent tag convention, for example:

-   `mhf_gallery`
-   `mhf_shg`
-   `mhf_jlg`
-   `mhf_farmers_club`
-   `mhf_women_horti_club`

Define and document the upload/tagging workflow for the client.

Important distinctions:

-   Uploading an image into a folder does not necessarily make it
    available to a public listing endpoint.
-   A tag-based listing and a folder-based listing are not
    interchangeable.
-   Cloudinary delivery URLs are not equivalent to Cloudinary Admin API
    access.
-   Do not expose the Cloudinary API Secret or privileged credentials in
    browser code.
-   Do not call privileged Admin API operations directly from the
    frontend.

If the preferred public listing mechanism is unavailable or unsuitable,
stop and present alternatives. Do not silently add a backend, database,
or secret to the frontend. Obtain approval for any architectural change.

Possible alternatives to present for approval:

1.  A small approved serverless function that securely retrieves a
    restricted list of assets.
2.  A manually maintained gallery manifest if the client accepts that
    new images will require a configuration update.

Explain the security, maintenance, and cost implications before
proceeding.

### 6.5 Gallery data normalization

Create a typed internal gallery image model, for example:

``` ts
export interface GalleryImage {
  id: string;
  publicId: string;
  secureUrl: string;
  alt: string;
  caption?: string;
  category: string;
  width?: number;
  height?: number;
}
```

The actual Cloudinary response may not contain captions or meaningful
alt text. Do not invent descriptive captions. Use a safe fallback alt
value or a client-approved metadata convention.

Normalize and validate the external response before passing it to UI
components.

### 6.6 Image transformations

Use Cloudinary delivery transformations where appropriate:

-   Automatic format selection.
-   Automatic quality.
-   Appropriate width.
-   Appropriate crop mode.
-   Responsive sizes.

Requirements:

-   Use `srcset` or an equivalent responsive image strategy where
    practical.
-   Use lazy loading for below-the-fold images.
-   Set image aspect ratios or dimensions to reduce layout shift.
-   Avoid downloading full-resolution originals for small cards.
-   Preserve suitable quality in the lightbox.

------------------------------------------------------------------------

## 7. Application Structure

Use a feature-based structure similar to:

``` text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
├── components/
│   ├── common/
│   ├── layout/
│   ├── navigation/
│   ├── footer/
│   └── ui/
├── features/
│   ├── home/
│   │   ├── components/
│   │   └── pages/
│   ├── about/
│   │   └── pages/
│   ├── projects/
│   │   ├── components/
│   │   ├── data/
│   │   └── pages/
│   ├── groups/
│   │   ├── components/
│   │   ├── data/
│   │   └── pages/
│   ├── gallery/
│   │   ├── components/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── pages/
│   └── contact/
│       └── pages/
├── config/
│   ├── images.ts
│   ├── site.ts
│   └── cloudinary.ts
├── hooks/
├── lib/
├── types/
├── utils/
├── styles/
└── main.tsx
```

The agent may refine this structure when there is a clear technical
reason. Any significant architectural deviation must be explained before
implementation.

### 7.1 Component principles

-   Keep components focused and reusable.
-   Separate data from presentation.
-   Separate Cloudinary integration from UI components.
-   Avoid large page components containing all business logic.
-   Use explicit TypeScript types.
-   Avoid unnecessary global state.
-   Prefer simple local state when sufficient.
-   Avoid premature abstractions.

------------------------------------------------------------------------

## 8. Configuration and Environment

Use environment variables only for configuration that genuinely needs
them.

Provide `.env.example` with placeholder values.

Never commit `.env`.

Do not put the Cloudinary API Secret or Admin API credentials in any
Vite environment variable. Vite variables prefixed with `VITE_` are
exposed to browser code.

If the approved public listing endpoint requires a public Cloudinary
cloud name or other non-secret configuration, it may be exposed
intentionally. Document why it is safe.

Keep site content such as organization contact details and social links
in a central configuration file where appropriate.

------------------------------------------------------------------------

## 9. Accessibility Requirements

Implement:

-   Semantic HTML.
-   Logical heading hierarchy.
-   Descriptive image alt text.
-   Keyboard-accessible navigation.
-   Keyboard-accessible lightbox.
-   Visible focus indicators.
-   Appropriate button names.
-   Sufficient color contrast.
-   Reduced-motion support.
-   Accessible mobile menu.
-   Correct labels for any interactive controls.

Do not use clickable non-semantic elements when a button or link is
appropriate.

------------------------------------------------------------------------

## 10. SEO Requirements

Implement:

-   Unique page title.
-   Page-specific meta description.
-   Open Graph metadata.
-   Canonical URL configuration.
-   `robots.txt`.
-   Sitemap.
-   Descriptive route slugs.
-   Organization structured data using verified details only.
-   Correct language metadata.
-   Appropriate social sharing image where available.

Do not invent organization address, registration, telephone, or other
structured data.

------------------------------------------------------------------------

## 11. Error Handling and User Experience

Every data-driven or interactive feature must have clear states.

Required states include:

-   Loading.
-   Success, where relevant.
-   Empty.
-   Error.
-   Not found.
-   Image load failure.

For the gallery:

-   Do not show a blank page while loading.
-   Show a useful empty state when no images exist.
-   Show a friendly error state if Cloudinary listing fails.
-   Provide a retry action where practical.
-   Avoid exposing raw API responses or stack traces to visitors.

For projects:

-   Unknown slugs must show a designed not-found state.
-   Missing optional content must not create empty sections.

------------------------------------------------------------------------

## 12. Performance Requirements

Prioritize:

-   Optimized Cloudinary image delivery.
-   Responsive image sizes.
-   Lazy loading.
-   Code splitting for suitable routes.
-   Minimal dependencies.
-   Stable layout dimensions.
-   Efficient component rendering.
-   Avoiding unnecessary network requests.

Aim for Lighthouse scores of 90+ where practical, without sacrificing
accessibility or correctness.

Do not claim performance targets have been met without running the
relevant audits.

------------------------------------------------------------------------

## 13. Testing Strategy

Add tests appropriate to the chosen implementation.

At minimum, test:

### Routing

-   Every public route loads.
-   Unknown routes show a not-found page.
-   Unknown project slugs show a project not-found state.

### Projects

-   Project cards render from typed data.
-   Detail pages display the correct project.
-   Optional sections are omitted when empty.
-   Unpublished projects are not shown.

### Groups

-   All configured groups render.
-   Group gallery links point to the correct routes.
-   Unknown group routes are handled safely.

### Gallery

-   Cloudinary listing response is normalized correctly.
-   Category filters return the expected images.
-   Each group gallery filters correctly.
-   Empty results show an empty state.
-   Listing failures show an error state.
-   Lightbox opens and closes.
-   Next and previous navigation works.
-   Keyboard interactions work.

### General quality

-   TypeScript check passes.
-   Lint passes.
-   Production build succeeds.
-   No critical browser console errors.
-   No horizontal overflow at common viewport sizes.

Do not report a test as passing unless it was actually run.

------------------------------------------------------------------------

## 14. Development and Implementation Workflow

Development must be incremental and approval-driven.

### Phase 0 -- Repository Inspection and Technical Planning

Before coding:

1.  Inspect the repository and current working tree.
2.  Identify existing files and dependencies.
3.  Review the supplied design reference.
4.  Confirm the proposed stack.
5.  Propose the final folder structure.
6.  Define page-level component architecture.
7.  Investigate Cloudinary dynamic listing feasibility.
8.  Identify any account settings or client assets required.
9.  Document technical risks and alternatives.
10. Present the implementation plan.

**Do not write application code before approval of Phase 0.**

### Phase 1 -- Project Foundation

-   Initialize or configure Vite, React, and TypeScript.
-   Configure Tailwind CSS.
-   Configure routing.
-   Add design tokens and global styles.
-   Create shared layout components.
-   Create central site and image configuration.
-   Verify TypeScript and production build.

### Phase 2 -- Shared UI and Home Page

-   Navbar and mobile menu.
-   Footer.
-   Buttons and reusable UI elements.
-   Hero section.
-   Focus area blocks.
-   About preview.
-   Featured projects preview.
-   Group preview.
-   Gallery preview.
-   Contact CTA.

### Phase 3 -- About and Projects

-   About page.
-   Project types and data.
-   Project card component.
-   Project listing.
-   Reusable project detail template.
-   Dynamic project routes.
-   Unknown-project handling.

### Phase 4 -- Groups

-   Group configuration.
-   Group listing page.
-   Group cards.
-   Group gallery routes.

### Phase 5 -- Cloudinary Gallery

-   Verify public listing/tagging mechanism.
-   Implement Cloudinary listing service.
-   Normalize and validate listing responses.
-   Implement gallery grid.
-   Implement filters.
-   Implement group galleries.
-   Implement lightbox.
-   Implement loading, empty, error, and retry states.
-   Verify that a newly uploaded and correctly tagged image appears
    without frontend code changes, subject to documented Cloudinary
    caching behaviour.

### Phase 6 -- Contact Page

-   Contact information.
-   Phone and WhatsApp actions.
-   Email action.
-   Maps link or embed.
-   Approved enquiry mechanism, if any.

### Phase 7 -- Final Quality and Deployment Preparation

-   Accessibility review.
-   Responsive review.
-   SEO review.
-   Performance review.
-   Security review.
-   Test suite.
-   Production build.
-   Deployment instructions.
-   Client handover documentation.

### Phase completion protocol

At the end of each phase, report:

1.  What was implemented.
2.  Files created or modified.
3.  Dependencies added and why.
4.  Tests executed and actual results.
5.  Known issues.
6.  Decisions required from the user.

Wait for approval before starting the next major phase.

Do not silently skip failed tests or change the approved architecture.

------------------------------------------------------------------------

## 15. Acceptance Criteria

The website is ready for client review when all applicable criteria
below are met.

### Design

-   [ ] The overall design closely follows the supplied reference.
-   [ ] The design is consistent across all pages.
-   [ ] Typography, colors, spacing, and image ratios are consistent.
-   [ ] Mobile, tablet, and desktop layouts work correctly.

### Content

-   [ ] Only client-approved organizational content is published.
-   [ ] No fictional projects or statistics are displayed.
-   [ ] Missing information is handled gracefully.
-   [ ] Contact details are verified.

### Projects and groups

-   [ ] Project cards are data-driven.
-   [ ] Project detail pages use a reusable template.
-   [ ] Unknown project routes are handled.
-   [ ] Group cards are data-driven.
-   [ ] Each group links to its correct gallery.

### Cloudinary

-   [ ] Logo and static images load from Cloudinary.
-   [ ] Image transformations are optimized.
-   [ ] Dynamic gallery discovery uses a verified supported mechanism.
-   [ ] Correctly tagged new gallery images appear without editing React
    source code.
-   [ ] Group-specific galleries display the correct images.
-   [ ] No secret credentials are exposed in frontend code.
-   [ ] Loading, empty, and error states work.

### Quality

-   [ ] TypeScript check passes.
-   [ ] Lint passes.
-   [ ] Automated tests pass.
-   [ ] Production build succeeds.
-   [ ] No critical accessibility issues remain.
-   [ ] No critical browser console errors remain.
-   [ ] Deployment steps are documented.

------------------------------------------------------------------------

## 16. Client Inputs Required

The implementation must use actual client-approved materials.

Collect the following:

### Organization

-   Official organization name.
-   Approved introduction.
-   Mission and vision.
-   Objectives and activities.
-   Verified address and contact information.
-   Official logo.

### Projects

-   Current project names.
-   Approved descriptions.
-   Verified objectives and activities.
-   Project photographs.
-   Location, dates, and status only where confirmed.

### Groups

-   Approved descriptions for SHG, JLG, Farmers Club, and Women Horti
    Club.
-   Group photographs.
-   Any additional verified details the organization wants published.

### Images

-   Logo.
-   Home banner.
-   About banner.
-   About section images.
-   Project images.
-   General gallery photographs.
-   Group photographs.

### Contact and branding

-   Phone and WhatsApp numbers.
-   Email address.
-   Google Maps location.
-   Social media links.
-   Domain and hosting decisions.
-   Cloudinary account access and required configuration.

Do not block the entire project because some content is pending. Build
the structure with clearly identified placeholders, but do not publish
placeholders as real organizational facts.

------------------------------------------------------------------------

## 17. Final Technical Rules for the AI Agent

1.  Read this document fully before implementation.
2.  Treat this document and the approved Phase 0 plan as the project
    baseline.
3.  Do not change the technology stack without approval.
4.  Do not add a database or admin dashboard.
5.  Do not expose Cloudinary secrets.
6.  Do not assume folder uploads automatically create public gallery
    listings.
7.  Verify the Cloudinary discovery mechanism before implementing the
    dynamic gallery.
8.  Do not invent organization content.
9.  Do not create fake project cards or statistics.
10. Use reusable, typed components and centralized configuration.
11. Keep code clean, readable, and maintainable.
12. Add appropriate tests for implemented functionality.
13. Run checks before declaring a phase complete.
14. Explain architectural decisions and trade-offs.
15. Ask for approval before major scope or architecture changes.

**Begin with Phase 0 only. Inspect, investigate, and present the plan.
Wait for explicit approval before writing application code.**

------------------------------------------------------------------------

# 18. Mandatory Data-Driven Content Architecture

This section is mandatory and takes precedence over any earlier example
that places content directly inside feature components.

The application must follow a **data-driven architecture**. All
frequently changed website content must be separated from UI components
and maintained in centralized, typed data modules.

The goal is that an authorized developer can update organization text,
mission, vision, objectives, contact details, groups, or projects by
editing the relevant data file without rewriting page components.

## 18.1 Required source structure

Use this structure, or a clearly justified equivalent approved during
Phase 0:

``` text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
│
├── components/
│   ├── common/
│   ├── layout/
│   ├── navigation/
│   └── ui/
│
├── data/
│   ├── site/
│   │   ├── organization.ts
│   │   ├── navigation.ts
│   │   └── contact.ts
│   ├── home/
│   │   └── home-content.ts
│   ├── about/
│   │   └── about-content.ts
│   ├── projects/
│   │   └── projects.ts
│   └── groups/
│       └── groups.ts
│
├── features/
│   ├── home/
│   │   ├── components/
│   │   └── pages/
│   ├── about/
│   │   ├── components/
│   │   └── pages/
│   ├── projects/
│   │   ├── components/
│   │   └── pages/
│   ├── groups/
│   │   ├── components/
│   │   └── pages/
│   ├── gallery/
│   │   ├── components/
│   │   ├── services/
│   │   ├── hooks/
│   │   └── pages/
│   └── contact/
│       ├── components/
│       └── pages/
│
├── config/
│   ├── images.ts
│   ├── site.ts
│   └── cloudinary.ts
│
├── lib/
├── hooks/
├── types/
├── utils/
└── styles/
```

Do not create duplicate sources of truth. If an existing example
elsewhere in this document suggests a different path for project or
group data, use the `src/data/` structure above unless Phase 0 documents
and obtains approval for a better alternative.

## 18.2 Content that must be data-driven

Keep the following content outside JSX page components:

-   Organization name and tagline.
-   Organization introduction.
-   Mission.
-   Vision.
-   Objectives.
-   Home page headlines and descriptions.
-   Home page focus-area labels and descriptions.
-   About page sections.
-   Navigation labels and destinations.
-   Contact information.
-   Social links.
-   Project records.
-   Group records.
-   Reusable CTA labels and descriptions where appropriate.

Example organization data:

``` ts
export interface OrganizationInfo {
  name: string;
  tagline: string;
  description: string;
}

export const organization: OrganizationInfo = {
  name: "Mass Horticulture Foundation",
  tagline: "Cultivate • Empower • Prosper",
  description: "CLIENT_APPROVED_DESCRIPTION",
};
```

Example About data:

``` ts
export interface AboutContent {
  title: string;
  introduction: string;
  mission: {
    title: string;
    description: string;
    points: string[];
  };
  vision: {
    title: string;
    description: string;
  };
  objectives: string[];
}

export const aboutContent: AboutContent = {
  title: "About Our Foundation",
  introduction: "CLIENT_APPROVED_CONTENT",
  mission: {
    title: "Our Mission",
    description: "CLIENT_APPROVED_CONTENT",
    points: [],
  },
  vision: {
    title: "Our Vision",
    description: "CLIENT_APPROVED_CONTENT",
  },
  objectives: [],
};
```

All example placeholder strings above are development placeholders. They
must never be published as actual organization content.

## 18.3 Typed project and group data

Projects and groups must be represented as typed arrays in their own
data modules.

Requirements:

-   Each record must have a stable unique ID.
-   Each record must have a unique URL slug.
-   Each record must have an explicit publication flag.
-   Required and optional fields must be clearly typed.
-   Optional content sections must be omitted from rendering when empty.
-   UI components must map over the data rather than contain one-off
    hardcoded cards.
-   Adding a new project or group must not require creating a new page
    component.
-   Routes and gallery links must be derived safely from validated slugs
    and group configuration.
-   Duplicate IDs or slugs must be caught by tests or development-time
    validation.

For groups, define a typed `Group` model and keep SHG, JLG, Farmers
Club, and Women Horti Club in `src/data/groups/groups.ts`.

Each group record should support its display name, slug, approved
description, representative image reference, gallery tag/category
mapping, and publication state.

For projects, define a typed `Project` model in
`src/data/projects/projects.ts`. Each project record should support its
title, slug, short description, cover image, publication state, and
optional detail sections such as objectives, activities, location,
dates, status, and gallery images.

Do not create fictitious records to demonstrate the design in
production.

## 18.4 Data, configuration, and presentation boundaries

Maintain these boundaries:

-   `src/data/`: client-facing content and structured records.
-   `src/config/`: technical configuration and image URL configuration.
-   `src/types/`: shared TypeScript types when they are used across
    features.
-   `src/features/`: page and feature presentation logic.
-   `src/components/`: reusable presentation components.
-   `src/lib/` or feature services: external integration and
    infrastructure logic.
-   `src/utils/`: small pure utility functions.

Do not place Cloudinary secrets or privileged credentials in data files.

Do not place long content paragraphs, project records, group records, or
contact details directly inside page JSX.

Avoid both extremes: do not create a separate file for every tiny
string, and do not create one enormous file containing all website
content. Organize by domain and responsibility.

## 18.5 Content validation

Use TypeScript types and appropriate runtime/development validation for
structured data.

Validate at least:

-   Unique project IDs and slugs.
-   Unique group IDs and slugs.
-   Required titles and descriptions.
-   Valid image URL/reference format where applicable.
-   Valid gallery tag/category mapping.
-   Valid internal route construction.

Invalid data should be caught during development, testing, or build
validation rather than causing unexplained runtime failures.

------------------------------------------------------------------------

# 19. Production-Grade Engineering Standards

Production readiness is mandatory. Do not interpret "production-ready"
as merely making the page render or making the build pass.

The implementation must prioritize correctness, maintainability,
security, accessibility, performance, and predictable failure handling.

## 19.1 Engineering principles

-   Use strict TypeScript.
-   Avoid `any`; use `unknown` and narrow types when handling untrusted
    data.
-   Avoid unsafe type assertions.
-   Keep functions small and single-purpose.
-   Use clear names and consistent conventions.
-   Keep UI, data, configuration, and service logic separate.
-   Avoid duplicated logic.
-   Avoid unnecessary abstractions and premature optimization.
-   Avoid deeply nested conditional rendering.
-   Avoid giant components and giant utility files.
-   Keep dependencies minimal and justified.
-   Do not suppress TypeScript, lint, or test errors merely to get a
    successful build.
-   Do not leave dead code, unused dependencies, debug logging, or
    temporary mock data in the production build.
-   Add comments for non-obvious decisions, not for self-explanatory
    code.

## 19.2 TypeScript and build configuration

Configure TypeScript with strict checks, including where compatible:

-   `strict`
-   `noImplicitAny`
-   `strictNullChecks`
-   `noUnusedLocals`
-   `noUnusedParameters`
-   `noFallthroughCasesInSwitch`

Use appropriate Vite, ESLint, and formatting configuration.

The production build must fail on genuine type or compile errors.

Do not use `@ts-ignore` or broad lint disables as routine fixes. If an
exception is unavoidable, document its reason and scope.

## 19.3 Error-handling architecture

Implement error handling at the correct boundaries.

### Application-level errors

-   Add a React error boundary around the application or suitable route
    boundaries.
-   Show a friendly fallback UI when an unexpected rendering error
    occurs.
-   Provide a safe recovery action, such as retrying or returning home.
-   Never expose stack traces, secrets, or internal implementation
    details to visitors.

### Service-level errors

External service code must:

-   Validate inputs before making requests.
-   Check HTTP response status.
-   Handle network failures.
-   Handle invalid JSON.
-   Validate response shape before use.
-   Handle missing or malformed fields.
-   Return predictable typed results or throw documented typed errors.
-   Avoid swallowing exceptions.
-   Avoid leaking raw provider responses into the UI.

### UI-level errors

Each asynchronous or data-driven feature must provide:

-   Loading state.
-   Empty state.
-   Error state.
-   Retry action when retry is useful.
-   Success state where relevant.

Do not show an infinite spinner after a request fails.

### Cloudinary gallery errors

Handle at least:

-   Network unavailable.
-   Request timeout.
-   Non-success HTTP status.
-   Invalid JSON.
-   Unexpected response structure.
-   Empty image list.
-   Missing image URL.
-   Broken image delivery URL.
-   Unsupported or missing metadata.
-   Rate limiting or temporary provider failure, where applicable.

The gallery must remain usable when one image is broken. A single failed
image must not crash the entire gallery.

## 19.4 Network, timeout, retry, and latency policy

The website is primarily a static frontend, so avoid unnecessary runtime
network calls.

For Cloudinary gallery discovery:

-   Fetch only the data required by the current gallery view.
-   Do not repeatedly fetch the same list during unrelated component
    renders.
-   Use a shared service and hook rather than embedding fetch logic in
    multiple components.
-   Deduplicate concurrent identical requests where practical.
-   Set a finite request timeout using `AbortController`.
-   Cancel obsolete requests when the component unmounts or the selected
    category changes.
-   Avoid race conditions where a slower old request overwrites a newer
    selection.
-   Use a small, bounded retry policy only for transient failures.
-   Do not retry permanent client errors indefinitely.
-   Respect `Retry-After` when supplied and relevant.
-   Avoid retry storms.
-   Provide a manual retry action.
-   Document cache duration and the expected delay before newly uploaded
    images appear.

Do not add retries to static image delivery in a way that causes
excessive network requests.

## 19.5 Caching strategy

Use caching deliberately and document the chosen behaviour.

-   Cache gallery listing responses for a reasonable, configurable
    period.
-   Avoid refetching on every small UI interaction.
-   Provide a clear refresh/retry path.
-   Ensure new Cloudinary uploads become visible within the documented
    cache window.
-   Do not claim instant updates if the listing endpoint or CDN caches
    responses.
-   Use Cloudinary's optimized delivery and caching behaviour for image
    assets.
-   Avoid unnecessary cache-busting query parameters that defeat CDN
    caching.

The cache policy must balance fast browsing with the client's
expectation that newly uploaded gallery images appear automatically.

## 19.6 Frontend performance and responsiveness

Performance must be considered throughout development, not added as a
final patch.

Required practices:

-   Keep the initial JavaScript bundle small.
-   Lazy-load non-critical routes or components where useful.
-   Avoid loading gallery data on pages that do not need it.
-   Avoid rendering the entire gallery when only a limited preview is
    needed.
-   Use pagination, progressive loading, or a sensible display limit if
    gallery volume becomes large.
-   Use responsive Cloudinary image transformations.
-   Load appropriately sized thumbnails in grids.
-   Load larger images only when needed in the lightbox.
-   Use lazy loading for below-the-fold images.
-   Set width/height or aspect ratio to prevent layout shift.
-   Avoid unnecessary state updates and repeated expensive calculations.
-   Use memoization only where profiling or clear rendering behaviour
    justifies it.
-   Avoid excessive animation and large third-party scripts.
-   Prevent layout shifts when fonts and images load.
-   Use route-level code splitting where appropriate.
-   Avoid unnecessary network requests and duplicated requests.

Do not promise "zero latency" or perfect performance. Measure real
behaviour and optimize against defined targets.

### Performance verification targets

Use Lighthouse and browser performance tools on a production build.

Aim for:

-   Lighthouse Performance: 90+ on representative pages where practical.
-   Lighthouse Accessibility: 90+.
-   Lighthouse Best Practices: 90+.
-   Lighthouse SEO: 90+.
-   Good Core Web Vitals, especially LCP, INP, and CLS.
-   No major render-blocking assets or avoidable layout shifts.
-   No unnecessarily large initial image or JavaScript payload.

Record the test environment, page, and result. These are targets, not
claims to make without measurement.

## 19.7 Image performance standards

-   Use `f_auto` and `q_auto` where appropriate.
-   Use crop and width transformations appropriate to the component.
-   Do not use original full-resolution images for small cards.
-   Use responsive image sizes or `srcset` where practical.
-   Keep image aspect ratios stable.
-   Use meaningful alt text from client-approved metadata where
    available.
-   Use empty alt text for purely decorative images.
-   Do not use the same oversized image source for every viewport.
-   Avoid preloading every image.
-   Preload only the genuine above-the-fold hero image when it is
    beneficial.
-   Lazy-load below-the-fold images.
-   Ensure the logo is crisp and not unnecessarily oversized.

## 19.8 Security standards

-   Never expose Cloudinary API Secret or Admin API credentials.
-   Never place secrets in `VITE_` environment variables.
-   Never commit `.env` files.
-   Keep `.env.example` limited to safe placeholders.
-   Use only the approved public Cloudinary delivery/listing
    capabilities in browser code.
-   Do not assume a Cloudinary folder is private or public without
    verifying its access configuration.
-   Do not render untrusted remote strings as HTML.
-   Avoid `dangerouslySetInnerHTML`; if a genuine requirement arises,
    obtain approval and sanitize appropriately.
-   Validate external response data.
-   Use safe external link attributes when opening new tabs.
-   Do not include private client information in logs.
-   Do not log full environment configuration or credentials.

## 19.9 Accessibility and usability standards

-   Use semantic elements and correct landmarks.
-   Maintain logical heading order.
-   Ensure all actions are keyboard accessible.
-   Ensure focus is visible.
-   Manage focus correctly when the mobile menu and lightbox open and
    close.
-   Support Escape to close the lightbox.
-   Provide meaningful labels for icon-only buttons.
-   Maintain sufficient contrast.
-   Respect reduced-motion settings.
-   Do not rely on color alone to convey state.
-   Provide useful empty and error messages.
-   Avoid controls that look interactive but do nothing.

## 19.10 Logging and diagnostics

For this frontend-only project:

-   Use minimal, useful development diagnostics.
-   Remove noisy debug logs from production.
-   Never log secrets or sensitive client data.
-   Provide understandable error messages to users.
-   Where appropriate, log safe technical context in development to help
    diagnose integration failures.
-   Do not add a monitoring service unless its need, privacy
    implications, and cost are reviewed and approved.

------------------------------------------------------------------------

# 20. Production Quality Gates

A phase is not complete simply because its UI is visible.

Before marking a phase complete, run the relevant checks and report the
actual results.

Minimum project-wide checks:

1.  TypeScript check.
2.  ESLint check.
3.  Production build.
4.  Automated unit/component tests.
5.  Route verification.
6.  Responsive viewport review.
7.  Browser console review.
8.  Accessibility review.
9.  Network request review.
10. Performance audit on a production build.

For Cloudinary integration, also verify:

-   Correct public listing configuration.
-   Response parsing and validation.
-   Timeout and cancellation behaviour.
-   Cache behaviour.
-   Empty and failed responses.
-   A newly tagged image becoming visible without changing frontend
    source code.

Do not mark a check as passed unless it was actually executed.

If a check cannot be executed, report it as **Not verified**, explain
why, and identify what is needed to verify it.

------------------------------------------------------------------------

# 21. Updated Acceptance Criteria -- Data and Production Quality

In addition to the earlier acceptance criteria:

### Data-driven architecture

-   [ ] Organization content is stored in dedicated data modules.
-   [ ] Mission, vision, and objectives are not hardcoded in page JSX.
-   [ ] Contact and navigation data are centralized.
-   [ ] Projects are stored as typed records in one central module.
-   [ ] Groups are stored as typed records in one central module.
-   [ ] Reusable components render from these records.
-   [ ] A new project can be added without creating a new page
    component.
-   [ ] A new group can be added without duplicating group or gallery
    components.
-   [ ] Duplicate slugs and IDs are detected.
-   [ ] Empty optional sections are not rendered.

### Production engineering

-   [ ] Strict TypeScript checks pass.
-   [ ] No unexplained `any` types remain.
-   [ ] No ignored compiler or lint errors remain.
-   [ ] Error boundaries and useful fallback UI are implemented.
-   [ ] External responses are validated.
-   [ ] Network requests have appropriate timeout and cancellation
    behaviour.
-   [ ] Retries are bounded and only used for transient failures.
-   [ ] Loading, empty, error, and retry states work.
-   [ ] No secrets are exposed in frontend assets.
-   [ ] No critical console errors remain.
-   [ ] No unnecessary repeated requests remain.
-   [ ] Images are optimized and responsive.
-   [ ] Production build and automated tests pass.
-   [ ] Performance and accessibility results are measured and
    documented.

------------------------------------------------------------------------

# 22. Final Instruction: Quality Over Speed of Coding

The goal is not to generate the largest amount of code as quickly as
possible.

The goal is to deliver a reliable, maintainable, fast, secure, and
polished production-quality website.

The AI agent must:

1.  Understand the architecture before coding.
2.  Keep content separate from presentation.
3.  Keep integrations separate from UI.
4.  Implement proper error handling at service and UI boundaries.
5.  Avoid unnecessary dependencies and network requests.
6.  Measure performance rather than guessing.
7.  Write clean, typed, maintainable code.
8.  Test every important behaviour.
9.  Explain trade-offs and limitations honestly.
10. Stop and ask for approval before any architecture or scope change.

Do not claim that the website is production-ready merely because it runs
locally. Production readiness must be supported by passing checks,
tested behaviours, and documented limitations.

**The first action remains Phase 0: inspect the repository, verify
Cloudinary gallery feasibility, propose the complete architecture, and
wait for explicit approval before implementing application code.**
