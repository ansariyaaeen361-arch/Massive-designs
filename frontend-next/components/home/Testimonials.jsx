import { useEffect, useRef, useState } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { gsap } from '../../lib/gsap';
import Reveal from '../motion/Reveal';
import { testimonials } from './testimonialsData';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  const cardRef = useRef(null);

  const embedSrc = `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(current.href)}&show_text=true&width=500`;

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' },
    );
  }, [index]);

  const goPrev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const goNext = () => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Testimonials</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              What Our <span className="text-primary">Clients Say</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/50">
              Our clients tell the story better than we can. Read what they say about our approach, our commitment
              to excellence and the work we did for them.
            </p>

            <a
              href="https://www.trustpilot.com/review/massive-designs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex max-w-sm items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-primary/40"
            >
              <img
                src="/img/home/trust-pilot.webp"
                alt="Trustpilot"
                width="400"
                height="378"
                className="h-10 w-auto shrink-0"
              />
              <span className="text-xs leading-relaxed text-white/50">
                See our verified reviews on <span className="text-white">Trustpilot</span>
              </span>
            </a>

            <div className="mt-8 flex items-center gap-5">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={goPrev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-primary hover:text-primary"
              >
                <HiChevronLeft className="text-lg" />
              </button>
              <span className="text-xs uppercase tracking-wide text-white/40">
                {index + 1} / {testimonials.length}
              </span>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={goNext}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-primary hover:text-primary"
              >
                <HiChevronRight className="text-lg" />
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} y={36}>
            <div
              ref={cardRef}
              className="keep-dark relative mx-auto h-[360px] w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl shadow-black/20 lg:mx-0 lg:ml-auto"
            >
              <iframe
                key={current.href}
                src={embedSrc}
                title={`Facebook review ${index + 1}`}
                style={{ width: '100%', height: 560, border: 'none' }}
                scrolling="no"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/90 to-transparent" />
              <a
                href={current.href}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black px-5 py-2 text-xs font-medium uppercase tracking-wide text-white shadow-lg transition-colors hover:bg-primary hover:text-black"
              >
                View on Facebook
              </a>
            </div>
          </Reveal>
        </div>

        <div className="quotes">
          <figure className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <blockquote>
              “Massive Designs does excellent and beautiful work. The Designs are pristine, crisp and flawless. I
              have used this business on several occasions. You will not be disappointed.”
            </blockquote>
            <figcaption>
              <strong>Kyzia Walcott</strong> on Trustpilot
            </figcaption>
          </figure>
          <figure className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <blockquote>
              “Great Work,Great Quality,Fast Turnaround,Fair Pricing and a Great owner. Great company to do business
              with simple!!”
            </blockquote>
            <figcaption>
              <strong>Jay Higher</strong> on Trustpilot
            </figcaption>
          </figure>
          <figure className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <blockquote>“Great fast excellent work, great communication easy to work with highly recommend”</blockquote>
            <figcaption>
              <strong>Jason Cummings</strong> on Trustpilot
            </figcaption>
          </figure>
          <figure className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <blockquote>“Pleasant and professional thanks.”</blockquote>
            <figcaption>
              <strong>Karen</strong> on Trustpilot
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
