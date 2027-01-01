import Link from 'next/link';
import Reveal from '../motion/Reveal';

export default function FounderNote() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal className="founder rounded-3xl border border-white/10 bg-white/5">
          <img
            src="/img/home/james-hammer.webp"
            alt="James Hammer, founder of Massive Designs"
            width="400"
            height="400"
            loading="lazy"
          />
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Meet the founder</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">James Hammer</h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/70">
              James founded Massive Designs, a Texas web design agency based in North Richland Hills. Today our team
              of 20 handles design, development and marketing, so you deal with one company from first sketch to
              launch.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center rounded-full border border-primary px-8 py-4 text-sm font-medium uppercase tracking-wide text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-black"
            >
              Talk to our team
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
