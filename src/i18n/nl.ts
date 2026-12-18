import type { Messages } from './en'

export const nl: Messages = {
  lang: 'Nederlands',
  nav: { label: 'Hoofdmenu', projects: 'Projecten', hobbies: 'Hobby’s', server: 'Server', theme: 'Wissel tussen licht en donker', language: 'English' },
  footer: {
    art: 'Snektekeningen door',
    self: 'Deze site draait op mijn eigen server en laadt niets van derden.',
  },
  now: 'nu',
  topics: { All: 'Alles', Music: 'Muziek', Web: 'Web', Apps: 'Apps' },
  links: {
    code: 'Bekijk de code',
    download: 'Downloaden',
    firefox: 'Installeren in Firefox',
    oldCode: 'Bekijk de code van de eerste versie',
  },
  snek: {
    label: 'Por de skeletsnek',
    lines: ['Hé! Pas op mijn ribben.', 'Bij mij op de server werkt het.', 'De cloud is een mini-pc. Ik heb het nagekeken.', 'Nog één keer en ik roep de rest.'],
    party: 'Sneks, verzamelen!',
  },
  home: {
    title: 'Roland Moons',
    description: 'Developer die muziektools, een Discordbot en af en toe een gadget bouwt, en zijn eigen server draait.',
    photoAlt: 'Roland met zonnebril op de rotsen aan zee',
    photoCredit: 'Foto door mama',
    hey: 'Hey!',
    im: 'Ik ben',
    scroll: 'Scroll naar beneden',
    intro: 'Ik ben een developer die graag zelf bezit wat hij gebruikt. Ik bouw muziektools, een Discordbot en af en toe een gadget, en ik draai mijn eigen server.',
    cta: 'Bekijk mijn projecten',
    building: 'Waar ik aan bouw',
    all: (count: number) => `Alle ${count} projecten`,
    serverTitle: 'Het draait op mijn eigen hardware',
    serverText:
      'Mijn wachtwoorden, achtergronden en muziek synchroniseren via mijn eigen Nextcloud. Dezelfde mini-pc draait Snatchk en deze website.',
    serverCta: 'Over de server',
    aboutTitle: 'Vroeger haalde ik mijn speelgoed uit elkaar',
    aboutPhotoAlt: 'Roland in een lange jas in de sneeuw, met de Wolf’s Gravestone, een zwaard dat hij 3D-printte en schilderde',
    about: [
      'Terwijl andere kinderen met hun speelgoed speelden, wilde ik weten wat erin zat. Ik bouwde urenlang met LEGO Technic, en die nieuwsgierigheid ging later over naar computers en code.',
      'Tegenwoordig heb ik ook een 3D-printer en een lasergraveerder om ideeën om te zetten in iets dat je kunt vastnemen. Weg van het scherm speel ik gitaar.',
    ],
    hobbiesCta: 'Bekijk wat ik maak',
    studyTitle: 'Application Development aan Thomas More',
    study:
      'Ik studeerde op campus De Nayer in Sint-Katelijne-Waver: betrouwbare applicaties bouwen, Windows- en Linuxsystemen beheren, en het beste halen uit multicore- en GPU-systemen.',
    studyLink: 'Bekijk de opleiding',
    studySnekAlt: 'Snek met een papieren zak op zijn hoofd en een labojas',
  },
  projects: {
    title: 'Projecten',
    metaTitle: 'Projecten van Roland Moons',
    description: 'Een Discordbot, muziektools en websites, en het verhaal achter elk ervan.',
    intro: 'Muziektools, een Discordbot en websites. Open er een om te zien hoe het werkt en hoe het in de loop der tijd veranderde.',
    snekAlt: 'Snek met een grafsteen als hoofd en een mok koffie',
    all: 'Alle projecten',
    filter: 'Filter op onderwerp',
  },
  project: {
    metaTitle: (name: string) => `${name} van Roland Moons`,
    back: 'Alle projecten',
    facts: 'Over het project',
    what: 'Wat',
    when: 'Wanneer',
    stack: 'Gemaakt met',
    screenshots: 'Schermafbeeldingen',
    how: 'Hoe het werkt',
    history: 'Hoe het zover kwam',
    next: 'Volgend project',
  },
  hobbies: {
    title: 'Hobbyprojecten',
    metaTitle: 'Hobbyprojecten van Roland Moons',
    description: 'Wat ik maak als ik niet achter het toetsenbord zit: 3D-geprinte en geschilderde props uit games, en meer.',
    intro: 'Wat ik maak als ik niet achter het toetsenbord zit, met een 3D-printer, verf en wat het idee verder nodig heeft. De props zijn geprint van modellen die ik op Thingiverse vond, en met de hand afgewerkt.',
    snekAlt: 'Snek met een heksenhoed, een staf en een boek',
    soon: 'Foto’s volgen nog',
    model: 'Het 3D-model op Thingiverse',
    photos: 'Foto’s',
  },
  server: {
    title: 'Mijn eigen server',
    description: 'Van een Raspberry Pi naar een mini-pc: de server thuis achter mijn wachtwoorden, muziek, Discordbot en deze website.',
    intro:
      'Ik bezit graag zelf de dingen waar ik op vertrouw. Mijn wachtwoorden, muziek en achtergronden, mijn Discordbot en deze website staan allemaal op een kleine machine thuis.',
    drawing: 'Een Raspberry Pi, met een pijl naar de mini-pc die hem verving',
    storyTitle: 'Hoe het groeide',
    story: [
      {
        title: 'Een Raspberry Pi voor Snatchk',
        text: 'In het begin had de server één taak: mijn Discordbot online houden.',
      },
      {
        title: 'Overal mijn wachtwoorden',
        text: 'Mijn wachtwoorden zaten in Chrome. Dat synchroniseerde wel, maar niet naar elk toestel dat ik gebruik, zoals mijn Steam Deck. Ik wilde één wachtwoorddatabase die overal synchroniseert, dus probeerde ik Nextcloud op de Pi. Het werkte, alleen heel traag.',
      },
      {
        title: 'Een tweedehands mini-pc',
        text: 'Daarom kocht ik goedkoop een HP mini-pc zonder geheugen, en vulde ik die aan met onderdelen uit oude laptops.',
      },
      {
        title: 'Back-ups, want nu telt het',
        text: 'Toen er steeds meer van mijn leven op stond, was een kapotte schijf geen optie meer. Er worden nu degelijk back-ups van gemaakt.',
      },
    ],
    specsTitle: 'De machine',
    photoAlt: 'De HP ProDesk mini-pc met een schijvenbehuizing erbovenop',
    specs: [
      ['Model', 'HP ProDesk mini-pc'],
      ['Processor', 'Intel Core i5-6500T, 4 kernen op 2,5 GHz'],
      ['Geheugen', 'Uit oude laptops gehaald'],
    ],
    runsTitle: 'Wat erop draait',
    runs: [
      {
        name: 'Nextcloud',
        text: 'Synchroniseert mijn wachtwoorddatabase, meer dan 2.000 achtergronden met art uit games die ik graag speel, en zo’n 40 GB muziek.',
      },
      { name: 'Snatchk', text: 'Mijn Discordbot, die muziek speelt en meepraat.', project: 'snatchk' },
      { name: 'Deze website', text: 'Je bekijkt hem nu.', project: 'ghosta-be' },
      {
        name: 'Proxy voor gameservers',
        text: 'Af en toe host ik een server voor vrienden: Minecraft, Palworld, Satisfactory, wat we op dat moment spelen. De mini-pc is de proxy ervoor.',
      },
    ],
    quote:
      'Mijn muziek streamt van mijn eigen server. Ik heb alle voordelen van streaming, en niemand kan een nummer van me afpakken door het offline te halen.',
    relatedTitle: 'Dat zie je in wat ik bouw',
    related: [
      { project: 'ripa', text: 'vult die muziekbibliotheek met bestanden die ik houd, getagd en gesorteerd.' },
      { project: 'b-side-index', text: 'kijkt in mijn eigen muziekserver terwijl ik surf.' },
      { project: 'ghosta-be', text: 'wordt geserveerd vanaf diezelfde mini-pc.' },
    ],
  },
  viewer: { label: 'Fotoweergave', previous: 'Vorige foto', next: 'Volgende foto', close: 'Sluiten' },
}
