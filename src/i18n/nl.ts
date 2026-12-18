import type { Messages } from './en'

export const nl: Messages = {
  lang: 'Nederlands',
  skip: 'Naar de inhoud',
  nav: { label: 'Hoofdmenu', projects: 'Projecten', hobbies: 'Hobby’s', server: 'Server', theme: 'Wissel tussen licht en donker', language: 'English' },
  footer: {
    art: 'Snektekeningen door',
    self: 'Deze site draait op mijn eigen server en laadt niets van derden.',
  },
  now: 'nu',
  topics: { All: 'Alles', Music: 'Muziek', Web: 'Web', Apps: 'Apps' },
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
  server: {
    drawing: 'Een Raspberry Pi, met een pijl naar de mini-pc die hem verving',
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
}
