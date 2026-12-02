/**
 * Real photographs supplied by their original contributors via Pexels.
 * Editorial reference images only: they are NOT records/evidence from this
 * fictitious programme, its sample locations or its people.
 *
 * Photo source and attribution details are in PHOTOGRAPHY.md.
 * External images are requested directly from the Pexels CDN (not self-hosted).
 */
export const media = {
  mangroveAerial: {
    image: 'https://images.pexels.com/photos/2666806/pexels-photo-2666806.jpeg?auto=compress&w=1260&h=750&dpr=1',
    source: 'https://www.pexels.com/photo/green-trees-2666806/',
    alt: 'A boat travelling along a river between dense mangrove trees in Indonesia',
  },
  mangrovePlanting: {
    image: 'https://images.pexels.com/photos/35623102/pexels-photo-35623102/free-photo-of-man-volunteering-in-mangrove-reforestation.jpeg?auto=compress&w=1260&h=750&dpr=1',
    source: 'https://www.pexels.com/photo/man-volunteering-in-mangrove-reforestation-35623102/',
    alt: 'A volunteer planting mangroves in Indonesia, shown as a contextual photograph',
  },
  coastalTide: {
    image: 'https://images.pexels.com/photos/31996018/pexels-photo-31996018/free-photo-of-scenic-mangrove-trees-at-low-tide-in-indonesia.jpeg?auto=compress&w=1260&h=750&dpr=1',
    source: 'https://www.pexels.com/photo/scenic-mangrove-trees-at-low-tide-in-indonesia-31996018/',
    alt: 'Mangrove trees standing on an exposed coastal tidal flat at low tide',
  },
} as const;
