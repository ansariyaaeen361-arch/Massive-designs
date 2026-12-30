import { brand, socialLinks } from './brand';

export const SITE_URL = 'https://massive-designs.com';

export function getOrganizationNode() {
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: brand.name,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/favicon.png`,
    },
    telephone: brand.phone,
    email: brand.email,
    description:
      'Massive Designs is a Texas web design and digital marketing agency providing web design and development, SEO, branding, content marketing, social media marketing, and app development services.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '8350 Davis Boulevard',
      addressLocality: 'North Richland Hills',
      addressRegion: 'TX',
      postalCode: '76182',
      addressCountry: 'US',
    },
    areaServed: { '@type': 'State', name: 'Texas' },
    makesOffer: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Design and Development', url: `${SITE_URL}/web-design-development/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Search Engine Optimization', url: `${SITE_URL}/seo-services/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Branding and Logo Design', url: `${SITE_URL}/branding-logo-design/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Content Marketing', url: `${SITE_URL}/content-marketing/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Social Media Marketing', url: `${SITE_URL}/social-media-marketing/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mobile App Development', url: `${SITE_URL}/mobile-app-development/` } },
    ],
    sameAs: socialLinks.map((s) => s.url),
  };
}

export function getBreadcrumbNode({ slug, items }) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}/${slug}/#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      ...items.map((item, i) => ({ '@type': 'ListItem', position: i + 2, ...item })),
    ],
  };
}

export function getServicePageNodes({ slug, serviceName, serviceDescription, pageName, pageDescription, breadcrumb }) {
  const serviceId = `${SITE_URL}/${slug}/#service`;
  const nodes = [
    {
      '@type': 'Service',
      '@id': serviceId,
      name: serviceName,
      url: `${SITE_URL}/${slug}/`,
      description: serviceDescription,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'State', name: 'Texas' },
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/${slug}/#webpage`,
      url: `${SITE_URL}/${slug}/`,
      name: pageName,
      description: pageDescription,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': serviceId },
      mainEntity: { '@id': serviceId },
      ...(breadcrumb ? { breadcrumb: { '@id': `${SITE_URL}/${slug}/#breadcrumb` } } : {}),
      inLanguage: 'en-US',
    },
  ];
  if (breadcrumb) nodes.push(getBreadcrumbNode({ slug, items: breadcrumb }));
  return nodes;
}

export function getAreaPageNodes({ slug, city, pageName, pageDescription, breadcrumb }) {
  const serviceId = `${SITE_URL}/${slug}/#service`;
  const nodes = [
    {
      '@type': 'Service',
      '@id': serviceId,
      name: `Web Design & Digital Marketing Services in ${city}, TX`,
      url: `${SITE_URL}/${slug}/`,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'City', name: city, containedInPlace: { '@type': 'State', name: 'Texas' } },
      serviceType: [
        'Web Design and Development',
        'Search Engine Optimization',
        'Digital Marketing',
        'Branding and Logo Design',
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/${slug}/#webpage`,
      url: `${SITE_URL}/${slug}/`,
      name: pageName,
      description: pageDescription,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': serviceId },
      mainEntity: { '@id': serviceId },
      ...(breadcrumb ? { breadcrumb: { '@id': `${SITE_URL}/${slug}/#breadcrumb` } } : {}),
      inLanguage: 'en-US',
    },
  ];
  if (breadcrumb) nodes.push(getBreadcrumbNode({ slug, items: breadcrumb }));
  return nodes;
}

export function getWebPageNode({ slug, pageName, pageDescription, pageType = 'WebPage', breadcrumb }) {
  const node = {
    '@type': pageType,
    '@id': `${SITE_URL}/${slug}/#webpage`,
    url: `${SITE_URL}/${slug}/`,
    name: pageName,
    description: pageDescription,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    ...(breadcrumb ? { breadcrumb: { '@id': `${SITE_URL}/${slug}/#breadcrumb` } } : {}),
    inLanguage: 'en-US',
  };
  return breadcrumb ? [node, getBreadcrumbNode({ slug, items: breadcrumb })] : node;
}

export function getWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: brand.name,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-US',
  };
}
