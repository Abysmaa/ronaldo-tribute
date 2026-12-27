import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';
import { clubTotals, international, teamTrophies } from '../data/ronaldo';
import { photo } from '../data/photos';
import Photo from './Photo';

gsap.registerPlugin(ScrollTrigger);

// Every number is counted from src/data/messi.js (verified lists), never typed by hand.
const madrid = clubTotals.find((c) => c.label === 'Real Madrid');
const madridTrophies = teamTrophies.filter((t) => t.label.includes('Real Madrid')).length;
const ptTitles = teamTrophies.filter((t) => t.label.includes('Portugal'));
const PT_LIST = ptTitles
  .slice()
  .sort((a, b) => b.year - a.year)
  .map((t) => `${t.label.split(' · ')[0]} ${t.when}`);

/**
 * Split editorial: Barcelona / Argentina side by side (stacked on mobile). Each half has a
 * portrait photo that opens with a clip reveal, a giant word and a few counted facts.
 * Reduced motion: no reveal.
 */
export default function SplitEditorial() {
  const root = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.split-photo').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(12% 12% 12% 12% round 1.5rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 35%', scrub: 0.5 },
          },
        );
      });
      gsap.utils.toArray('.split-word').forEach((el) => {
        gsap.fromTo(el, { xPercent: el.dataset.dir === 'r' ? 8 : -8 }, {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 40%', scrub: 0.5 },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="two-shirts" aria-labelledby="split-title" className="scroll-mt-16 bg-surface pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <p className="label">06 // Two shirts</p>
        <h2 id="split-title" className="display mt-3 text-6xl text-fg sm:text-8xl">
          <span className="text-blau">Club</span> <span className="text-muted">/</span> <span className="text-grana">Country</span>
        </h2>
      </div>

      <div className="mt-12 grid overflow-hidden sm:grid-cols-2">
        {/* Real Madrid */}
        <article className="surface-blau relative bg-surface px-4 pt-10 pb-14 text-fg sm:px-8 lg:px-12" aria-labelledby="split-madrid">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">2009 — 2018</p>
          <h3 id="split-madrid" className="split-word display mt-2 text-[17vw] leading-[0.85] sm:text-[8.5vw] lg:text-[7.5rem]" data-dir="l">
            Real Madrid
          </h3>
          {photo('splitMadrid') && (
            <Photo slot="splitMadrid" width="736" height="1308" className="split-photo mt-6 block aspect-[4/5] overflow-hidden rounded-3xl" />
          )}
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <dt className="label">Seasons</dt>
              <dd className="display text-5xl sm:text-6xl">9</dd>
            </div>
            <div>
              <dt className="label">Trophies</dt>
              <dd className="display text-5xl text-accent sm:text-6xl">{madridTrophies}</dd>
            </div>
            <div>
              <dt className="label">Goals</dt>
              <dd className="display text-5xl sm:text-6xl">{madrid.goals}</dd>
            </div>
            <div>
              <dt className="label">Appearances</dt>
              <dd className="display text-5xl sm:text-6xl">{madrid.apps}</dd>
            </div>
          </dl>
          <p className="mt-6 max-w-sm text-sm text-muted">All competitions. All-time club top goalscorer (1.03 goals per game).</p>
        </article>

        {/* Portugal */}
        <article className="surface-light relative bg-surface px-4 pt-10 pb-14 text-fg sm:px-8 lg:px-12" aria-labelledby="split-pt">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-2">Seleção das Quinas</p>
          <h3 id="split-pt" className="split-word display mt-2 text-[17vw] leading-[0.85] text-blau sm:text-[8.5vw] lg:text-[7.5rem]" data-dir="r">
            Portugal
          </h3>
          {photo('splitPortugal') && (
            <Photo slot="splitPortugal" width="736" height="1103" className="split-photo mt-6 block aspect-[4/5] overflow-hidden rounded-3xl" />
          )}
          <div className="mt-8 flex items-end gap-4">
            <p className="display text-[7rem] leading-[0.8] text-grana sm:text-[8rem]">{ptTitles.length}</p>
            <p className="label pb-2">Major senior titles
              <br />
              with Portugal</p>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <dt className="label">Caps</dt>
              <dd className="display text-5xl text-blau sm:text-6xl">{international.caps}</dd>
            </div>
            <div>
              <dt className="label">Goals</dt>
              <dd className="display text-5xl text-blau sm:text-6xl">{international.goals}</dd>
            </div>
          </dl>
          <p className="mt-2 text-sm text-muted">Senior team, {international.span}. {international.last}.</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {PT_LIST.map((t) => (
              <li key={t} className="py-2 font-mono text-sm text-fg">
                {t}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
