import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import { gsap } from '../../lib/gsap';
import AmbientGlow from '../motion/AmbientGlow';
import HeroFilm from './HeroFilm';
import HeroLeadForm from './HeroLeadForm';

const tickerItems = [
  'Branding & Logo',
  'Web Design & Development',
  'Social Media Marketing',
  'Content Marketing',
  'SEO Services',
  'Mobile App Development',
];

export default function Hero() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero-line', { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 })
        .fromTo('.hero-lead', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.35')
        .fromTo('.hero-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.35')
        .fromTo('.hero-copy', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .fromTo('.hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.35')
        .fromTo('.hero-proof', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.3');
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="hero-drive keep-dark relative isolate">
      <HeroFilm />
      <AmbientGlow position="top-left" size="xl" intensity="medium" />
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-6 pb-14 pt-32 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-40">
        <div className="lg:col-span-8" style={{ gridColumn: '1 / -1' }}>
          <h1 className="hero-title mt-6 text-4xl leading-[1.1] sm:text-6xl lg:text-7xl">
            <span className="hero-line block overflow-hidden">
              Texas Web Design <span className="text-primary">&amp;</span>{' '}
            </span>
            <span className="hero-line block overflow-hidden">Digital Marketing </span>
            <span className="hero-line block overflow-hidden">Agency</span>
          </h1>

          <HeroLeadForm />

          <div className="hero-sub mt-8 flex items-center gap-4">
            <h2 className="text-lg text-white sm:text-xl">
              Custom Websites, <span className="text-primary">Powerful Branding, Measurable Growth</span>
            </h2>
          </div>

          <p className="hero-copy mt-5 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
            Massive Designs is a Texas web design agency that helps brands grow with custom website design, branding
            and digital marketing. Our agency is based in{' '}
            <Link href="/areas-we-serve/north-richland-hills" className="text-primary hover:underline">
              North Richland Hills
            </Link>{' '}
            and has served <span className="text-white">147 happy clients</span>, with strategy and results behind
            every design.
          </p>

          <div className="hero-cta mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/projects/"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-medium uppercase tracking-wide text-black transition-transform duration-300 hover:-translate-y-1"
            >
              See Our Projects
              <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1">
                <HiArrowRight className="text-base" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="/website-audit"
              className="inline-flex items-center rounded-full border border-primary px-8 py-4 text-sm font-medium uppercase tracking-wide text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-black"
            >
              Free Website Audit
            </Link>
          </div>

          <figure className="hero-proof">
            <blockquote>
              &ldquo;Great fast excellent work, great communication easy to work with highly recommend&rdquo;
            </blockquote>
            <figcaption>
              Jason Cummings,{' '}
              <a
                href="https://www.trustpilot.com/review/massive-designs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                review on Trustpilot
              </a>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="relative mt-16 border-t border-white/10 bg-black/50 sm:mt-10">
        <div className="marquee-mask py-4">
          <div className="flex w-max animate-marquee items-center gap-10">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} className="flex shrink-0 items-center gap-10 text-xs uppercase tracking-[0.25em] text-white/40">
                {item}
                <span className="h-1 w-1 rounded-full bg-primary" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
