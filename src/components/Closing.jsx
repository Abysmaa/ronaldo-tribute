import { photo } from '../data/photos';
import PitchPattern from './PitchPattern';
import Sources from './Sources';

export default function Closing() {
  const closingPhoto = photo('closing');

  return (
    <>
      <section aria-labelledby="closing-title" className="surface-grana relative overflow-hidden py-28">
        {closingPhoto ? (
          <>
            <img
              src={closingPhoto}
              alt=""
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover grayscale"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-grana/90 via-grana/85 to-blau/90" aria-hidden="true" />
          </>
        ) : (
          <PitchPattern className="pointer-events-none absolute inset-0 h-full w-full text-paper/15" />
        )}
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-8">
          <p className="label">Full time</p>
          <h2 id="closing-title" className="display mt-4 text-[19vw] text-fg sm:text-[11rem]">
            Obrigado<span className="text-gold">,</span> <span className="text-gold">7</span>
          </h2>
          <p className="body-text mx-auto mt-6">
            For the headers, the knuckleball free kicks, and over two decades of relentless ambition. A small tribute made by a fan.
          </p>
          <p className="display mt-10 text-6xl tracking-[0.18em] text-gold sm:text-7xl" aria-hidden="true">
            CR7
          </p>
        </div>
      </section>

      <Sources />
    </>
  );
}
