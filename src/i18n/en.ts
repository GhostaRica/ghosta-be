export const en = {
  lang: 'English',
  skip: 'Skip to content',
  nav: { label: 'Main', projects: 'Projects', hobbies: 'Hobbies', server: 'Server', theme: 'Switch between light and dark', language: 'Nederlands' },
  footer: {
    art: 'Snek art by',
    self: 'This site runs on my own server and loads nothing from third parties.',
  },
  now: 'now',
  topics: { All: 'All', Music: 'Music', Web: 'Web', Apps: 'Apps' },
  snek: {
    label: 'Poke the skeleton snek',
    lines: ['Hey! Watch the ribs.', 'Runs fine on my server.', 'The cloud is a mini PC. I checked.', 'One more and I’m calling the others.'],
    party: 'Sneks, assemble!',
  },
  home: {
    title: 'Roland Moons',
    description: 'Developer who builds music tools, a Discord bot and the odd gadget, and runs his own server.',
    photoAlt: 'Roland sitting on a rocky shore in sunglasses',
    photoCredit: 'Photo by mom',
    hey: 'Hey!',
    im: 'I’m',
    scroll: 'Scroll down',
    intro: 'I’m a developer who likes owning the things I use. I build music tools, a Discord bot and the odd gadget, and I run my own server.',
    cta: 'See my projects',
    building: 'What I’ve been building',
    all: (count: number) => `All ${count} projects`,
    serverTitle: 'It runs on my own hardware',
    serverText:
      'My passwords, wallpapers and music sync through my own Nextcloud. The same mini PC runs Snatchk and this website.',
    serverCta: 'About the server',
    aboutTitle: 'I used to take my toys apart',
    aboutPhotoAlt: 'Roland in a long coat in the snow, holding the Wolf’s Gravestone, a sword he 3D printed and painted',
    about: [
      'While other kids played with their toys, I wanted to know what was inside. I spent hours on LEGO Technic, and that curiosity later moved to computers and code.',
      'These days I also have a 3D printer and a laser engraver to turn ideas into things you can hold. Away from the screen, I play guitar.',
    ],
    hobbiesCta: 'See what I make',
    studyTitle: 'Application Development at Thomas More',
    study:
      'I studied at the De Nayer campus in Sint-Katelijne-Waver: building reliable applications, managing Windows and Linux machines, and getting the most out of multicore and GPU systems.',
    studyLink: 'View the programme',
    studySnekAlt: 'Snek with a paper bag on its head and a lab coat',
  },
  server: {
    drawing: 'A Raspberry Pi, with an arrow to the mini PC that replaced it',
  },
  projects: {
    title: 'Projects',
    metaTitle: 'Projects by Roland Moons',
    description: 'A Discord bot, music tools and websites, and the story behind each of them.',
    intro: 'Music tools, a Discord bot and websites. Open one to see how it works and how it changed over time.',
    snekAlt: 'Snek with a gravestone for a head, holding a mug of coffee',
    all: 'All projects',
    filter: 'Filter by topic',
  },
}

export type Messages = typeof en
