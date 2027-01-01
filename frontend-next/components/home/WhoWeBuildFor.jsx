import Link from 'next/link';
import Reveal from '../motion/Reveal';

const tiles = [
  {
    className: 'who-0',
    href: '/projects/happy-homes.html',
    image: '/img/home/who-contractors.webp',
    title: 'Contractors and construction companies',
    text: 'Roofing, remodeling, HVAC, painting and landscaping.',
    cta: 'See Happy Homes',
  },
  {
    className: 'who-1',
    href: '/projects/elevate-vr.html',
    image: '/img/home/who-events.webp',
    title: 'Events and entertainment',
    text: 'A gaming trailer that brings the party to you.',
    cta: 'See Elevate VR',
  },
  {
    className: 'who-2',
    href: '/projects/mental-forge.html',
    image: '/img/home/who-training.webp',
    title: 'Training and education',
    text: 'Live workshops and online courses.',
    cta: 'See Mental Forge',
  },
  {
    className: 'who-3',
    href: '/projects/jedi-atlantis.html',
    image: '/img/home/who-comics.webp',
    title: 'Comics and creators',
    text: 'Worlds, characters and the books they live in.',
    cta: 'See Jedi Atlantis',
  },
];

export default function WhoWeBuildFor() {
  return (
    <section id="who-we-build-for" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Who we build for</p>
          <h2 className="mt-4 max-w-3xl text-4xl sm:text-5xl">
            We build for <span className="text-primary">every kind of business</span>
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/60">
            New or established, small business or growing brand, a single page or a full website: if you run it, we
            can build for it. Here are a few of the businesses we have worked with.
          </p>
        </Reveal>

        <div className="grid-who">
          {tiles.map((tile) => (
            <a key={tile.href} className={`${tile.className} keep-dark`} href={tile.href}>
              <img src={tile.image} alt="" loading="lazy" />
              <div className="t">
                <h3>{tile.title}</h3>
                <p>{tile.text}</p>
                <b>{tile.cta}</b>
              </div>
            </a>
          ))}
          <Link className="who-else" href="/contact">
            <div className="t">
              <h3>Something else? Tell us about it.</h3>
              <p>If you run a business, we want to hear from you.</p>
            </div>
            <b>Start your project</b>
          </Link>
        </div>
      </div>
    </section>
  );
}
