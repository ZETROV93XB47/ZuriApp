import { heroImages } from './images';

export const homeHero = {
  image: heroImages.springCollection,
  overline: 'SPRING COLLECTION',
  title: 'Affirmez votre style.',
  cta: 'DÉCOUVRIR',
};

export const limitedDrop = {
  image: heroImages.limitedDrop,
  title: 'LIMITED DROP',
  subtitle: 'EXCLUSIVE. ONLY FOR 72H.',
  endsAt: (() => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    d.setHours(14, 13, 28);
    return d.toISOString();
  })(),
};
