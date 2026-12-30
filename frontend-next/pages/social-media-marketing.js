import Link from 'next/link';
import Seo from '../components/layout/Seo';
import ServiceHero from '../components/service-page/ServiceHero';
import FeatureGrid from '../components/service-page/FeatureGrid';
import ProcessSteps from '../components/service-page/ProcessSteps';
import ServiceCta from '../components/service-page/ServiceCta';
import Reveal from '../components/motion/Reveal';
import { brand } from '../lib/brand';
import { getServicePageNodes, SITE_URL } from '../lib/schema';

const gallery = [
  { src: '/img/services/social-gallery/gallery-clients.webp', alt: 'Social Media Post Design' },
  { src: '/img/services/social-gallery/gallery-strategy.webp', alt: 'Social Media Strategy' },
  { src: '/img/services/social-gallery/gallery-ads.webp', alt: 'Ad Campaign Design' },
];

export default function SocialMediaMarketing() {
  return (
    <>
      <Seo
        title="Social Media Marketing Services in Texas | Massive Designs"
        description="Grow your brand on Facebook, Instagram and LinkedIn with Massive Designs' Texas social media marketing team and performance-driven campaigns."
        path="/social-media-marketing"
        schemaGraph={getServicePageNodes({
          slug: 'social-media-marketing',
          serviceName: 'Social Media Marketing',
          serviceDescription:
            'Social media marketing services for businesses in Texas, helping brands build their online presence, engage target audiences, create strategic content, and grow through social media platforms.',
          serviceTypes: [
            'Social Media Marketing',
            'Social Media Management',
            'Social Media Strategy',
            'Social Media Content Creation',
            'Social Media Advertising',
            'Audience Engagement',
            'Brand Awareness',
          ],
          pageName: 'Social Media Marketing in Texas | Massive Designs',
          pageDescription:
            'Massive Designs provides social media marketing services for Texas businesses, helping brands build awareness, engage audiences, create strategic content, and strengthen their online presence.',
          breadcrumb: [{ name: 'Social Media Marketing', item: `${SITE_URL}/social-media-marketing/` }],
        })}
      />
      <ServiceHero
        title="Social Media Marketing in Texas for Growing Local Brands"
        lead="Texas businesses get strategic social media marketing that builds awareness, engagement, and dependable leads through locally focused campaigns."
        crumb="Social Media Marketing"
        ctaLabel="Call +1 786 936 4483"
        ctaHref="tel:+17869364483"
      />

      <FeatureGrid
        heading="Top Social Media Marketing Agency in Texas"
        description={
          <>
            At Massive Designs, we build your social media campaigns around your specific Texas audience, industry,
            and growth goals. From content calendars and paid campaigns to community engagement, we align your
            social media with your broader digital presence, including{' '}
            <Link href="/web-design-development" className="text-primary hover:underline">
              web design & development
            </Link>
            , logo & branding, so your brand feels consistent and trustworthy. With creative content, targeted ads,
            and consistent engagement across Facebook, Instagram, LinkedIn, and other key platforms, we build loyal
            communities, generate qualified leads, and turn your social presence into a measurable growth engine.
          </>
        }
        items={[
          { title: 'Engaging Content Creation', description: 'We design creative posts, stories, and reels that represent your brand identity and inspire action among followers.' },
          { title: 'Targeted Advertising Campaigns', description: 'Our social media ads reach the right audience at the right time, maximizing engagement and return on investment.' },
          { title: 'Analytics & Growth Tracking', description: 'We monitor insights, optimize content, and deliver clear performance reports to ensure consistent growth.' },
        ]}
      />

      <ProcessSteps
        heading="How We Grow Texas Brands on Social"
        description="Our process blends creativity with data to deliver impactful social media results. From planning to execution, we focus on connecting your brand with your audience effectively."
        steps={[
          { number: '01', title: 'Research & Strategy', description: 'We study your Texas market, audience, and competitors, then map a focused social media strategy.' },
          { number: '02', title: 'Content Creation', description: 'Our team designs on-brand visuals and writes clear captions that speak to your local customers.' },
          { number: '03', title: 'Campaign Management', description: 'We manage targeted Facebook, Instagram, and LinkedIn campaigns to increase visibility, engagement, and qualified leads.' },
          { number: '04', title: 'Analytics & Optimization', description: 'We track performance, review what works, and refine your social media marketing for better long-term results.' },
        ]}
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl">Transform Your Brand&rsquo;s Social Media Presence</h2>
            <p className="mt-5 text-sm leading-relaxed text-white/50">
              From low engagement to powerful brand awareness, our social media strategies help businesses grow
              followers, reach, and conversions.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
            <Reveal className="overflow-hidden rounded-3xl lg:col-span-2">
              <img
                src="/img/home/dm-srv003.webp"
                alt="Social Media Marketing Texas"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </Reveal>

            <Reveal delay={0.1} className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <h3 className="text-lg text-primary">Before & After Impact</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">
                We turn inactive profiles into consistent, creative, and high-performing social pages with measurable
                growth.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-white/50">
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  Improved engagement rates
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  Strong brand storytelling
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  Better follower retention
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl">Our Creative Social Media Work</h2>
            <p className="mt-5 text-sm leading-relaxed text-white/50">
              Explore a few of our content samples and ad creatives that helped brands across Texas build meaningful
              connections with their audiences.
            </p>
          </Reveal>

          <Reveal delay={0.1} as="div" className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {gallery.map((item) => (
              <div key={item.alt} className="overflow-hidden rounded-3xl">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FeatureGrid
        columns={4}
        heading="Social Media Platforms We Manage"
        description="We help Texas businesses show up consistently on the social media platforms that matter most to their customers."
        items={[
          { title: 'Instagram Marketing', description: 'Eye-catching visuals and captions that reflect your brand tone and message.' },
          { title: 'LinkedIn Marketing', description: 'Publish professional content that builds authority, supports B2B relationships, and attracts qualified leads across Texas.' },
          { title: 'Facebook Marketing', description: 'Run targeted Facebook campaigns that boost local visibility, nurture interest, and turn followers into loyal buyers.' },
          { title: 'TikTok Marketing', description: 'Use short, trend-aware videos to introduce your brand, spark curiosity, and reach new audiences quickly.' },
        ]}
      />

      <FeatureGrid
        heading="Why Choose Massive Designs for Social Media Marketing?"
        description="We combine creativity with analytics to help brands communicate effectively, gain loyal audiences, and achieve consistent growth across platforms."
        items={[
          { title: 'Creative Team', description: 'Our designers and strategists build unique, brand-driven content that performs.' },
          { title: 'Targeted Growth', description: 'We focus on audience targeting that brings real engagement and conversions.' },
          { title: 'Transparent Reporting', description: 'Track results with regular performance reports and analytics insights.' },
        ]}
      />

      <ServiceCta
        heading="Let&rsquo;s Grow Your Brand on Social Media"
        paragraphs={[
          <>
            Ready to build meaningful connections and boost engagement? Partner with{' '}
            <Link href="/" className="text-primary hover:underline">
              Massive Designs
            </Link>{' '}
            for expert social media marketing in Texas.
          </>,
          "We'll help you create impactful strategies that bring visibility, credibility, and loyal followers to your brand.",
        ]}
        buttonLabel="Get More Customers from Social Media"
        buttonHref={brand.phoneTel}
      />
    </>
  );
}
