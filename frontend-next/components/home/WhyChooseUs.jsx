import Link from 'next/link';
import Reveal from '../motion/Reveal';
import AmbientGlow from '../motion/AmbientGlow';

const points = [
  'Website development, marketing, UI design, and app design experience in one place.',
  'An established web design company in Texas with 147 satisfied customers.',
  'A holistic strategy that covers branding, web design, and marketing.',
  'A full-time team of expert web designers, developers and marketers focused on your success.',
];

export default function WhyChooseUs() {
  return (
    <section className="relative isolate py-16 lg:py-24">
      <AmbientGlow position="bottom-right" size="lg" intensity="low" />
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <Reveal className="lg:col-span-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Why Choose Us</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">
            Why Choose <span className="text-primary">Massive Designs</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/50">
            Massive Designs has been a{' '}
            <Link href="/web-design-development" className="text-primary hover:underline">
              Texas web design and development company
            </Link>{' '}
            since 2020. Our reputation is based on excellence, integrity, and customer satisfaction. Our strategic
            and creative professionals work together, so your website, brand and marketing support each other. When
            you work with us, you get:
          </p>

          <ul className="mt-8 flex flex-col gap-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-white/70">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {point}
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-xl text-sm leading-relaxed text-white/50">
            Every web design and development project follows the same path: we plan around your business goals,
            design the layouts, then develop, test and launch.
          </p>

          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-primary px-8 py-4 text-sm font-medium uppercase tracking-wide text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-black"
          >
            About Massive Designs
          </Link>
        </Reveal>

        <Reveal delay={0.1} y={40} className="grid grid-cols-2 gap-4 lg:col-span-6">
          <img
            src="/img/home/work-why.webp"
            alt="Client websites by Massive Designs: Elevate VR, Yates Services and Baldovinos General Construction"
            width="900"
            height="464"
            className="col-span-2 h-[320px] w-full rounded-[2rem] object-cover"
          />
          <img
            src="/img/home/work-truck.webp"
            alt="Truck door sign made for Duck 'N Dive Pools"
            width="500"
            height="303"
            className="h-40 w-full rounded-2xl object-cover sm:h-48"
          />
          <img
            src="/img/home/work-hoodie.webp"
            alt="Hoodie made for Swift Home Improvements"
            width="500"
            height="303"
            className="h-40 w-full rounded-2xl object-cover sm:h-48"
          />
        </Reveal>
      </div>
    </section>
  );
}
