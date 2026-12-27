// Photo slots for Cristiano Ronaldo tribute.
// vite.config.js checks which files exist at build time (__PHOTOS__), so when no Ronaldo photos
// are placed in public/photos/ yet, photo(slot) returns null and every slot renders the built-in
// typography, vector, and 3D ball fallback design without broken images or 404s.

export const PHOTO_FILES = {
  hero: 'ronaldo-hero.webp',
  united: 'ronaldo-united.webp',
  madrid: 'ronaldo-madrid.webp',
  juventus: 'ronaldo-juventus.webp',
  ballondor: 'ronaldo-ballondor.webp',
  closing: 'ronaldo-closing.webp',
  splitMadrid: 'split-madrid.webp',
  splitPortugal: 'split-portugal.webp',
  log01: 'cr7-log-01-euro2016.webp',
  log01Mobile: 'cr7-log-01-euro2016-m.webp',
  log02: 'cr7-log-02-debut-2002.webp',
  log03: 'cr7-log-03-69goals-2013.webp',
  log04: 'cr7-log-04-nations-2019.webp',
  log05: 'cr7-log-05-ballondor-2017.webp',
  log06: 'cr7-log-06-bbc.webp',
  log07: 'cr7-log-07-bicycle.webp',
  log08: 'cr7-log-08-ucl-threepeat.webp',
  log09: 'cr7-log-09-goldenshoe.webp',
  log10: 'cr7-log-10-puskas.webp',
  log11: 'cr7-log-11-900goals.webp',
  era01: 'cr7-era-01-madeira.webp',
  era02: 'cr7-era-02-manchester.webp',
  era03: 'cr7-era-03-42goals.webp',
  era04: 'cr7-era-04-galactico.webp',
  era05: 'cr7-era-05-decima.webp',
  era06: 'cr7-era-06-euro2016.webp',
  era07: 'cr7-era-07-threepeat.webp',
  era08: 'cr7-era-08-turin.webp',
  era09: 'cr7-era-09-topscorer.webp',
  era10: 'cr7-era-10-siuuu.webp',
};

export const PHOTO_ALT = {
  hero: 'Cristiano Ronaldo in a Portugal shirt',
  united: 'Cristiano Ronaldo celebrating in a Manchester United shirt',
  madrid: 'Cristiano Ronaldo celebrating in a Real Madrid shirt',
  juventus: 'Cristiano Ronaldo celebrating in a Juventus shirt',
  ballondor: "Cristiano Ronaldo posing with Ballon d'Or trophies",
  splitMadrid: 'Cristiano Ronaldo in a Real Madrid kit raising his arms',
  splitPortugal: 'Cristiano Ronaldo in a Portugal kit celebrating',
  log01: 'Cristiano Ronaldo lifting the UEFA Euro 2016 trophy',
};

export const PHOTO_FOCUS = {};

export const PHOTO_CREDITS = {};

/* global __PHOTOS__ */
const AVAILABLE = typeof __PHOTOS__ === 'object' && __PHOTOS__ ? __PHOTOS__ : {};

/** URL of a photo slot, or null when the file is not in public/photos/. */
export function photo(slot) {
  return AVAILABLE[slot]?.src || null;
}

export function photoAvif(slot) {
  return AVAILABLE[slot]?.avif || null;
}
