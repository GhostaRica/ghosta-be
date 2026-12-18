import type { Locale, Text } from '../i18n'

export type Topic = 'Music' | 'Web' | 'Apps'
type LinkKind = 'code' | 'download' | 'firefox' | 'oldCode'

export interface Project {
  slug: string
  /** One name for every language, or one per language */
  name: string | Text
  /** One line for the card */
  summary: Text
  kind: Text
  start: number
  /** Leave out for a project of one year, 'now' for one that's still going */
  end?: number | 'now'
  topics: Topic[]
  stack: (string | Text)[]
  /** File name in src/assets/covers, 900 x 563 */
  cover: string
  coverAlt: Text
  /** Shown on the home page */
  featured?: boolean
  /** Paragraphs at the top of the project page */
  story: Record<'en' | 'nl', string[]>
  highlights: { en: [title: string, text: string]; nl: [title: string, text: string] }[]
  /** Dates as 2022-08 or 2026-12-11 */
  milestones?: { date: string; en: [title: string, text: string]; nl: [title: string, text: string] }[]
  /** File names in src/assets/screenshots */
  screenshots?: { file: string; caption: Text }[]
  links: { kind: LinkKind; href: string }[]
  /** Why there is no link to the code */
  codeNote?: Text
}

const PRIVATE: Text = { en: 'The code is private.', nl: 'De code is privé.' }

// Shown in this order
export const projects: Project[] = [
  {
    slug: 'snatchk',
    name: 'Snatchk',
    summary: {
      en: 'A Discord bot that plays music, talks back, and has been part of my friends’ server since 2022.',
      nl: 'Een Discordbot die muziek speelt, terugpraat, en al sinds 2022 deel uitmaakt van de server van mijn vrienden.',
    },
    kind: { en: 'Discord bot', nl: 'Discordbot' },
    start: 2022,
    end: 'now',
    topics: ['Music'],
    stack: ['Python', 'discord.py', 'yt-dlp', 'FFmpeg', 'Claude API'],
    cover: 'snatchk.webp',
    coverAlt: { en: 'Snatchk: a round white snake wearing a fedora', nl: 'Snatchk: een ronde witte slang met een hoed' },
    featured: true,
    story: {
      en: [
        'Snatchk joined the Sneks Mafia Discord server on 14 August 2022 as a school project. I liked it too much to stop there, so I kept it running and have been adding to it ever since.',
        'It started on a Raspberry Pi and now runs on my own server. Its main job is playing music in voice channels, and these days it also joins the conversation.',
      ],
      nl: [
        'Snatchk kwam op 14 augustus 2022 op de Sneks Mafia Discordserver als schoolproject. Ik vond het te leuk om daar te stoppen, dus hield ik het draaiende en bouw ik er sindsdien aan verder.',
        'Het begon op een Raspberry Pi en draait nu op mijn eigen server. De hoofdtaak is muziek spelen in spraakkanalen, en tegenwoordig praat het ook mee.',
      ],
    },
    highlights: [
      {
        en: ['One interface for every music source', 'YouTube, Bandcamp, SoundCloud, Spotify and BiliBili links all go through the same small service interface. Supporting a new platform means writing one class and registering it; the queue and player don’t change.'],
        nl: ['Eén interface voor elke muziekbron', 'Links van YouTube, Bandcamp, SoundCloud, Spotify en BiliBili gaan allemaal door dezelfde kleine service-interface. Een nieuw platform ondersteunen betekent één klasse schrijven en registreren; de wachtrij en speler veranderen niet.'],
      },
      {
        en: ['The next song is ready before you need it', 'While a song plays, a background worker downloads the next one in the queue. That keeps the gap between songs short, and a cleanup task stops the cache from filling the disk.'],
        nl: ['Het volgende nummer staat al klaar', 'Terwijl een nummer speelt, downloadt een achtergrondtaak het volgende in de wachtrij. Zo blijft de pauze tussen nummers kort, en een opruimtaak zorgt dat de cache de schijf niet vult.'],
      },
      {
        en: ['Chat that knows when to be quiet', 'Mention Snatchk and it wakes up, reads along for a while, and may join in by itself. When nobody talks to it, it goes back to sleep. In some channels it holds back even more.'],
        nl: ['Chatten, en weten wanneer te zwijgen', 'Noem Snatchk en het wordt wakker, leest een tijdje mee en praat soms uit zichzelf mee. Praat niemand ertegen, dan valt het weer in slaap. In sommige kanalen houdt het zich nog meer in.'],
      },
      {
        en: ['Memory is opt-in', 'Snatchk only remembers people who asked it to. Anyone can see what it stored about them, delete parts of it, or opt out and have all of it removed.'],
        nl: ['Onthouden enkel met toestemming', 'Snatchk onthoudt alleen iets over mensen die daarom vroegen. Iedereen kan zien wat het over hen bewaarde, delen ervan wissen, of zich afmelden zodat alles verdwijnt.'],
      },
    ],
    milestones: [
      { date: '2022-08', en: ['Joins the server', 'A school project starts playing music for friends.'], nl: ['Komt op de server', 'Een schoolproject begint muziek te spelen voor vrienden.'] },
      { date: '2022-12', en: ['Moves into git', 'The first commit: a music cog, a misc cog and a lot of GIFs.'], nl: ['Verhuist naar git', 'De eerste commit: een muziek-cog, een cog voor de rest en heel wat GIF’s.'] },
      { date: '2023-08', en: ['First music rewrite', 'Version 2 of the music code replaces the original.'], nl: ['Eerste herschrijving van de muziek', 'Versie 2 van de muziekcode vervangt het origineel.'] },
      { date: '2025-11', en: ['Port to discord.py', 'A new library underneath, and the music player rewritten again.'], nl: ['Overstap naar discord.py', 'Een nieuwe bibliotheek eronder, en de muziekspeler opnieuw herschreven.'] },
      { date: '2026-01', en: ['Preloading and caching', 'The next song is downloaded while the current one plays.'], nl: ['Vooraf laden en cachen', 'Het volgende nummer wordt gedownload terwijl het huidige speelt.'] },
      { date: '2026-06', en: ['Bandcamp support', 'Music from more than just YouTube.'], nl: ['Bandcamp-ondersteuning', 'Muziek van meer dan alleen YouTube.'] },
      { date: '2026-11', en: ['More sources, fewer bugs', 'SoundCloud, Spotify and Rainwave radio, plus a full restructure and a round of bug fixing.'], nl: ['Meer bronnen, minder bugs', 'SoundCloud, Spotify en Rainwave-radio, plus een volledige herstructurering en een ronde bugs oplossen.'] },
      { date: '2026-12', en: ['Snatchk starts talking', 'Chat with opt-in memory, a personality that grows per server, and a control panel to tune it.'], nl: ['Snatchk begint te praten', 'Chatten met geheugen op aanvraag, een persoonlijkheid die per server groeit, en een paneel om alles bij te stellen.'] },
    ],
    links: [],
    codeNote: PRIVATE,
  },
  {
    slug: 'b-side-index',
    name: 'B-Side Index',
    summary: {
      en: 'A browser extension that tells you whether the song you’re listening to is already in your own music library.',
      nl: 'Een browserextensie die je vertelt of het nummer dat je beluistert al in je eigen muziekbibliotheek zit.',
    },
    kind: { en: 'Browser extension', nl: 'Browserextensie' },
    start: 2026,
    topics: ['Music', 'Web'],
    stack: ['TypeScript', 'Svelte', 'WXT', 'SCSS', 'Vitest'],
    cover: 'b-side-index.webp',
    coverAlt: {
      en: 'A music video page with the B-Side Index panel listing the matching songs from the library',
      nl: 'Een pagina met een muziekvideo en het paneel van B-Side Index met de overeenkomende nummers uit de bibliotheek',
    },
    featured: true,
    story: {
      en: [
        'When you keep your own music library, you keep asking the same question on YouTube: do I have this one already? B-Side Index answers it on the page.',
        'It works on YouTube, YouTube Music and Bandcamp, in Firefox and Chrome, and looks songs up on your own Subsonic or Ampache server.',
      ],
      nl: [
        'Wie een eigen muziekbibliotheek bijhoudt, stelt zich op YouTube steeds dezelfde vraag: heb ik deze al? B-Side Index geeft het antwoord op de pagina zelf.',
        'Het werkt op YouTube, YouTube Music en Bandcamp, in Firefox en Chrome, en zoekt nummers op in je eigen Subsonic- of Ampache-server.',
      ],
    },
    highlights: [
      {
        en: ['Video titles are messy', 'A title can hold decorative brackets, emoji, translated names and “feat.” credits in the middle. Most of the work is in reading the real artist and song out of that, backed by tests.'],
        nl: ['Videotitels zijn rommelig', 'Een titel kan sierhaakjes, emoji, vertaalde namen en “feat.”-vermeldingen middenin bevatten. Het meeste werk zit in daar de echte artiest en het nummer uit halen, met tests als vangnet.'],
      },
      {
        en: ['The same song in another script', 'It matches kana, kanji and loanword spellings of Japanese titles, and simplified against traditional Chinese, so a song isn’t missed because it was filed under a different spelling.'],
        nl: ['Hetzelfde nummer in een ander schrift', 'Het herkent kana-, kanji- en leenwoordspellingen van Japanse titels, en vereenvoudigd tegenover traditioneel Chinees, zodat een nummer niet gemist wordt omdat het anders gespeld werd.'],
      },
      {
        en: ['Honest about doubt', 'A cover version or a loose match is shown as a “maybe” instead of a yes or a no.'],
        nl: ['Eerlijk over twijfel', 'Een cover of een losse match wordt getoond als “misschien” in plaats van ja of nee.'],
      },
    ],
    milestones: [
      { date: '2026-12-11', en: ['First release', 'Popup, on-page badge, song matching and the optional kanji dictionary.'], nl: ['Eerste release', 'Pop-up, badge op de pagina, nummers herkennen en het optionele kanji-woordenboek.'] },
      { date: '2026-12-15', en: ['Tests and a restructure', 'The matching code gets its own test suite.'], nl: ['Tests en een herstructurering', 'De code die nummers vergelijkt krijgt eigen tests.'] },
      { date: '2026-12-16', en: ['Version 1.2', 'Chinese titles, better title reading and “maybe” results.'], nl: ['Versie 1.2', 'Chinese titels, titels beter lezen en “misschien” als resultaat.'] },
    ],
    screenshots: [
      {
        file: 'b-side-index-badge.webp',
        caption: {
          en: 'Click the badge to see the matching songs from your library, with album, year, length and audio quality.',
          nl: 'Klik op de badge om de overeenkomende nummers uit je bibliotheek te zien, met album, jaar, lengte en geluidskwaliteit.',
        },
      },
      {
        file: 'b-side-index-settings.webp',
        caption: {
          en: 'Choose which sites to check, pick a light or dark theme, and hide the badge for songs you don’t have.',
          nl: 'Kies welke sites gecontroleerd worden, een licht of donker thema, en verberg de badge voor nummers die je niet hebt.',
        },
      },
    ],
    links: [
      { kind: 'firefox', href: 'https://addons.mozilla.org/en-US/firefox/addon/b-side-index/' },
      { kind: 'code', href: 'https://github.com/GhostaRica/B-Side-Index' },
    ],
  },
  {
    slug: 'ripa',
    name: 'Ripa',
    summary: {
      en: 'A terminal app that saves albums and songs as neatly tagged MP3s, sorted and ready for a media server.',
      nl: 'Een terminalapp die albums en nummers opslaat als netjes getagde MP3’s, gesorteerd en klaar voor een mediaserver.',
    },
    kind: { en: 'Terminal app', nl: 'Terminalapp' },
    start: 2025,
    end: 'now',
    topics: ['Music', 'Apps'],
    stack: ['Python', 'curses', 'yt-dlp', 'FFmpeg', 'GitHub Actions'],
    cover: 'ripa.webp',
    coverAlt: {
      en: 'Ripa in a terminal: the songs of an album on the left, the cover and details of the selected song on the right',
      nl: 'Ripa in een terminal: de nummers van een album links, de hoes en details van het gekozen nummer rechts',
    },
    featured: true,
    story: {
      en: [
        'Ripa started as a short script to get an album from YouTube Music with the right cover and track numbers. It grew into a full terminal app with menus, settings and a preview of every song.',
        'The goal hasn’t changed: the files should land in the library looking like someone filed them by hand.',
      ],
      nl: [
        'Ripa begon als een kort script om een album van YouTube Music binnen te halen met de juiste hoes en tracknummers. Het groeide uit tot een volwaardige terminalapp met menu’s, instellingen en een voorbeeld van elk nummer.',
        'Het doel is niet veranderd: de bestanden moeten in de bibliotheek belanden alsof iemand ze met de hand heeft geordend.',
      ],
    },
    highlights: [
      {
        en: ['Fix it before it’s saved', 'Pick songs from an album, then edit the title, artist, album, track number or year, or trim the song to the part you want.'],
        nl: ['Verbeteren vóór het opslaan', 'Kies nummers uit een album en pas de titel, artiest, het album, tracknummer of jaar aan, of knip het nummer bij tot het stuk dat je wilt.'],
      },
      {
        en: ['Real covers in the terminal', 'Terminals that support Kitty graphics or Sixel show the actual cover art. Others get a version made of coloured blocks.'],
        nl: ['Echte hoezen in de terminal', 'Terminals met Kitty graphics of Sixel tonen de echte albumhoes. Andere krijgen een versie uit gekleurde blokjes.'],
      },
      {
        en: ['One bad song doesn’t stop the album', 'Blocked or private songs are grayed out with the reason, and failed downloads can be retried at the end.'],
        nl: ['Eén slecht nummer houdt het album niet tegen', 'Geblokkeerde of privénummers worden grijs weergegeven met de reden erbij, en mislukte downloads kun je op het einde opnieuw proberen.'],
      },
      {
        en: ['It updates itself', 'GitHub Actions builds the Windows and Linux versions with FFmpeg included. The app sees a new release and can replace itself.'],
        nl: ['Het werkt zichzelf bij', 'GitHub Actions bouwt de Windows- en Linuxversies met FFmpeg erbij. De app ziet een nieuwe release en kan zichzelf vervangen.'],
      },
    ],
    milestones: [
      { date: '2025-06', en: ['A script', 'Downloads an album with square covers and correct tags.'], nl: ['Een script', 'Downloadt een album met vierkante hoezen en juiste tags.'] },
      { date: '2025-07', en: ['An interactive menu', 'Arrow keys, a settings screen and song selection.'], nl: ['Een interactief menu', 'Pijltjestoetsen, een instellingenscherm en nummers kiezen.'] },
      { date: '2026-04', en: ['Downloadable builds', 'No Python needed anymore on Windows and Linux.'], nl: ['Kant-en-klare builds', 'Geen Python meer nodig op Windows en Linux.'] },
      { date: '2026-11', en: ['Preview, edit and trim', 'Covers in the terminal, editable details and a self-updater.'], nl: ['Voorbeeld, bewerken en knippen', 'Hoezen in de terminal, aanpasbare details en automatische updates.'] },
      { date: '2026-12', en: ['Automatic releases', 'A version bump on main now tags and publishes the release.'], nl: ['Automatische releases', 'Een nieuw versienummer op main tagt en publiceert nu de release.'] },
    ],
    screenshots: [
      {
        file: 'ripa-songs.webp',
        caption: {
          en: 'Choose the songs of an album, with the cover and details of the highlighted song beside the list.',
          nl: 'Kies de nummers van een album, met de hoes en details van het geselecteerde nummer naast de lijst.',
        },
      },
      { file: 'ripa-menu.webp', caption: { en: 'The main menu.', nl: 'Het hoofdmenu.' } },
      {
        file: 'ripa-settings.webp',
        caption: { en: 'Settings for folders, file names and cover art.', nl: 'Instellingen voor mappen, bestandsnamen en hoezen.' },
      },
    ],
    links: [
      { kind: 'download', href: 'https://github.com/GhostaRica/youtube-music-ripper/releases/latest' },
      { kind: 'code', href: 'https://github.com/GhostaRica/youtube-music-ripper' },
    ],
  },
  {
    slug: 'ghosta-be',
    name: 'ghosta.be',
    summary: {
      en: 'This site. First built in Angular, now rebuilt in Vue with hand-written CSS, and hosted on my own server.',
      nl: 'Deze site. Eerst gebouwd in Angular, nu opnieuw in Vue met zelfgeschreven CSS, en gehost op mijn eigen server.',
    },
    kind: { en: 'Website', nl: 'Website' },
    start: 2024,
    end: 'now',
    topics: ['Web'],
    stack: ['Vue', 'TypeScript', 'Vite', 'CSS'],
    cover: 'portfolio.webp',
    coverAlt: { en: 'The first version of this site, with a dark photo background', nl: 'De eerste versie van deze site, met een donkere foto als achtergrond' },
    story: {
      en: [
        'The picture above is the first version: Angular with Tailwind, and a projects page that still had placeholder text on it. This version is a fresh start in Vue, without a CSS library, in English and Dutch.',
      ],
      nl: [
        'De afbeelding hierboven is de eerste versie: Angular met Tailwind, en een projectenpagina waar nog opvultekst op stond. Deze versie is een nieuwe start in Vue, zonder CSS-bibliotheek, in het Engels en het Nederlands.',
      ],
    },
    highlights: [
      {
        en: ['Plain files from my own server', 'Every page is built to static HTML ahead of time, and served from the mini PC at home.'],
        nl: ['Gewone bestanden van mijn eigen server', 'Elke pagina wordt op voorhand gebouwd als statische HTML, en geserveerd vanaf de mini-pc thuis.'],
      },
      {
        en: ['Nothing from elsewhere', 'Fonts, images and scripts are all part of the site itself. Opening a page asks nothing from a third party.'],
        nl: ['Niets van elders', 'Lettertypes, afbeeldingen en scripts maken allemaal deel uit van de site zelf. Een pagina openen vraagt niets aan derden.'],
      },
    ],
    milestones: [
      { date: '2024-08', en: ['First version', 'Angular and Tailwind.'], nl: ['Eerste versie', 'Angular en Tailwind.'] },
      { date: '2024-12', en: ['Angular 19', 'A big upgrade to standalone components.'], nl: ['Angular 19', 'Een grote upgrade naar standalone components.'] },
      { date: '2026-12', en: ['Rebuilt in Vue', 'New design, real project pages, two languages and no CSS library.'], nl: ['Opnieuw gebouwd in Vue', 'Nieuw ontwerp, echte projectpagina’s, twee talen en geen CSS-bibliotheek.'] },
    ],
    links: [{ kind: 'oldCode', href: 'https://github.com/GhostaRica/ghosta-be/tree/v1-angular' }],
  },
]

export const findProject = (slug: string) => projects.find((project) => project.slug === slug)

/** A name or stack item in the right language */
export const inLocale = (value: string | Text, locale: Locale) => (typeof value === 'string' ? value : value[locale])

export function formatPeriod(project: Project, now: string): string {
  if (project.end === undefined) return String(project.start)
  return `${project.start} – ${project.end === 'now' ? now : project.end}`
}
