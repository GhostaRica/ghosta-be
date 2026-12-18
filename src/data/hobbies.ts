import type { Text } from '../i18n'

export interface Hobby {
  slug: string
  /** One name for every language, or one per language */
  name: string | Text
  year?: number
  text: Text
  /** How it was made, e.g. 3D printing or painting */
  tags?: Text[]
  /** Link to the 3D model it was printed from, to credit the designer */
  model?: string
  /** File names in src/assets/hobbies. The first one is the main photo, the rest show as thumbnails. */
  photos: { file: string; alt: Text }[]
}

const PRINTED: Text = { en: '3D printing', nl: '3D-printen' }
const PAINTED: Text = { en: 'Painting', nl: 'Schilderen' }

// The props were printed from models found on Thingiverse.
// Shown in this order, newest first. A hobby without photos gets a snek holding its spot.
export const hobbies: Hobby[] = [
  {
    slug: 'tarot-display',
    name: { en: 'Tarot card display', nl: 'Vitrine voor tarotkaarten' },
    year: 2026,
    text: {
      en: 'A lit display for my Reverse: 1999 tarot cards, badges and keychains. It started as a frame for a sports shirt: I swapped the acrylic front for glass, 3D printed the card holders and wired in the lights.',
      nl: 'Een verlichte vitrine voor mijn tarotkaarten, badges en sleutelhangers uit Reverse: 1999. Het begon als een kader voor een sportshirt: ik verving het acrylaat vooraan door glas, 3D-printte de kaarthouders en bouwde de verlichting erin.',
    },
    tags: [PRINTED, { en: 'LED lighting', nl: 'Ledverlichting' }],
    photos: [
      {
        file: 'tarot-1.webp',
        alt: { en: 'The finished display on the wall, with lit shelves full of cards and badges', nl: 'De afgewerkte vitrine aan de muur, met verlichte planken vol kaarten en badges' },
      },
      {
        file: 'tarot-2.webp',
        alt: { en: 'The empty case with the LED strips and the 3D printed holders fitted', nl: 'De lege vitrine met de ledstrips en de 3D-geprinte houders erin' },
      },
      {
        file: 'tarot-3.webp',
        alt: { en: 'The case lying flat while the cards are put in place', nl: 'De vitrine plat op de grond terwijl de kaarten een plaats krijgen' },
      },
    ],
  },
  {
    slug: 'wolfs-gravestone',
    name: 'Wolf’s Gravestone',
    year: 2021,
    text: {
      en: 'The two-handed sword from Genshin Impact, printed in pieces, sprayed black and painted by hand. About three weeks from the first raw prints to the photos in the snow.',
      nl: 'Het tweehandige zwaard uit Genshin Impact, in stukken geprint, zwart gespoten en met de hand geschilderd. Ongeveer drie weken van de eerste ruwe prints tot de foto’s in de sneeuw.',
    },
    tags: [PRINTED, PAINTED],
    photos: [
      {
        file: 'gravestone-1.webp',
        alt: { en: 'Roland in the snow with the finished sword on his shoulder', nl: 'Roland in de sneeuw met het afgewerkte zwaard op zijn schouder' },
      },
      {
        file: 'gravestone-2.webp',
        alt: { en: 'The raw printed pieces laid out, in grey, blue and red filament', nl: 'De ruwe geprinte stukken naast elkaar, in grijze, blauwe en rode filament' },
      },
      {
        file: 'gravestone-3.webp',
        alt: { en: 'The assembled sword sprayed black, standing in the garden', nl: 'Het in elkaar gezette zwaard, zwart gespoten, in de tuin' },
      },
      {
        file: 'gravestone-4.webp',
        alt: { en: 'The sword halfway through painting', nl: 'Het zwaard halverwege het schilderen' },
      },
      {
        file: 'gravestone-5.webp',
        alt: { en: 'The painted sword hanging on the wall next to two guitars', nl: 'Het geschilderde zwaard aan de muur naast twee gitaren' },
      },
      {
        file: 'gravestone-6.webp',
        alt: { en: 'The finished sword leaning against a tree in the snow', nl: 'Het afgewerkte zwaard tegen een boom in de sneeuw' },
      },
    ],
  },
  {
    slug: 'wingman',
    name: 'Wingman',
    model: 'https://www.thingiverse.com/thing:3463122',
    year: 2019,
    text: {
      en: 'The revolver from Apex Legends, printed in parts, painted silver, black and gold, and put together.',
      nl: 'De revolver uit Apex Legends, in delen geprint, zilver, zwart en goud geschilderd, en in elkaar gezet.',
    },
    tags: [PRINTED, PAINTED],
    photos: [
      {
        file: 'wingman-1.webp',
        alt: { en: 'The finished Wingman on a desk', nl: 'De afgewerkte Wingman op een bureau' },
      },
      {
        file: 'wingman-2.webp',
        alt: { en: 'Printed parts after their first coat of silver', nl: 'Geprinte delen na hun eerste laag zilver' },
      },
      {
        file: 'wingman-3.webp',
        alt: { en: 'All painted parts laid out on the workbench', nl: 'Alle geschilderde delen op de werkbank' },
      },
      {
        file: 'wingman-4.webp',
        alt: { en: 'The two halves coming together', nl: 'De twee helften die samenkomen' },
      },
      {
        file: 'wingman-5.webp',
        alt: { en: 'Close-up of the barrel and cylinder', nl: 'Close-up van de loop en de cilinder' },
      },
    ],
  },
  {
    slug: 'corvo-mask',
    model: 'https://www.thingiverse.com/thing:537582',
    name: { en: 'Corvo Attano’s mask', nl: 'Masker van Corvo Attano' },
    year: 2018,
    text: {
      en: 'The mask from Dishonored: a 3D printed mechanism in gold, a mask painted black and a red fabric piece cut to a pattern.',
      nl: 'Het masker uit Dishonored: een 3D-geprint mechaniek in goud, een zwart geschilderd masker en een rood stuk stof op patroon geknipt.',
    },
    tags: [PRINTED, PAINTED, { en: 'Fabric', nl: 'Stof' }],
    photos: [
      {
        file: 'corvo-1.webp',
        alt: { en: 'The finished mask on a stand, seen from the side', nl: 'Het afgewerkte masker op een standaard, van opzij' },
      },
      {
        file: 'corvo-2.webp',
        alt: { en: 'The printed gold mechanism', nl: 'Het geprinte gouden mechaniek' },
      },
      {
        file: 'corvo-3.webp',
        alt: { en: 'The mechanism put together', nl: 'Het mechaniek in elkaar gezet' },
      },
      {
        file: 'corvo-4.webp',
        alt: { en: 'The two halves of the mask sprayed black', nl: 'De twee helften van het masker zwart gespoten' },
      },
      {
        file: 'corvo-5.webp',
        alt: { en: 'The pattern drawn on red fabric', nl: 'Het patroon getekend op rode stof' },
      },
      {
        file: 'corvo-6.webp',
        alt: { en: 'The finished mask from the front', nl: 'Het afgewerkte masker van voren' },
      },
    ],
  },
]
