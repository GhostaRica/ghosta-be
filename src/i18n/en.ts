export const en = {
  lang: 'English',
  nav: { label: 'Main', projects: 'Projects', hobbies: 'Hobbies', server: 'Server', theme: 'Switch between light and dark', language: 'Nederlands' },
  footer: {
    art: 'Snek art by',
    self: 'This site runs on my own server and loads nothing from third parties.',
  },
  now: 'now',
  topics: { All: 'All', Music: 'Music', Web: 'Web', Apps: 'Apps' },
  links: {
    code: 'View the code',
    download: 'Download',
    firefox: 'Get it for Firefox',
    oldCode: 'View the first version’s code',
  },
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
  projects: {
    title: 'Projects',
    metaTitle: 'Projects by Roland Moons',
    description: 'A Discord bot, music tools and websites, and the story behind each of them.',
    intro: 'Music tools, a Discord bot and websites. Open one to see how it works and how it changed over time.',
    snekAlt: 'Snek with a gravestone for a head, holding a mug of coffee',
    all: 'All projects',
    filter: 'Filter by topic',
  },
  project: {
    metaTitle: (name: string) => `${name} by Roland Moons`,
    back: 'All projects',
    facts: 'Project facts',
    what: 'What',
    when: 'When',
    stack: 'Made with',
    screenshots: 'Screenshots',
    how: 'How it works',
    history: 'How it got here',
    next: 'Next project',
  },
  hobbies: {
    title: 'Hobby projects',
    metaTitle: 'Hobby projects by Roland Moons',
    description: 'Things I make away from the keyboard: 3D printed and painted props from games, and more.',
    intro: 'Things I make away from the keyboard, with a 3D printer, paint and whatever else the idea needs. The props are printed from models I found on Thingiverse and finished by hand.',
    snekAlt: 'Snek in a witch’s hat with a staff and a book',
    soon: 'Photos coming soon',
    model: 'The 3D model on Thingiverse',
    photos: 'Photos',
  },
  server: {
    title: 'My own server',
    description: 'From a Raspberry Pi to a mini PC: the home server behind my passwords, music, Discord bot and this website.',
    intro:
      'I like owning the things I depend on. My passwords, music and wallpapers, my Discord bot and this website all live on a small machine at home.',
    drawing: 'A Raspberry Pi, with an arrow to the mini PC that replaced it',
    storyTitle: 'How it grew',
    story: [
      {
        title: 'A Raspberry Pi for Snatchk',
        text: 'At first the server had one job: keeping my Discord bot online.',
      },
      {
        title: 'Passwords everywhere',
        text: 'My passwords lived in Chrome. It synced, but not to every device I use, like my Steam Deck. I wanted one password database that syncs everywhere, so I tried Nextcloud on the Pi. It ran, just very slowly.',
      },
      {
        title: 'A second-hand mini PC',
        text: 'So I bought a cheap HP mini PC that came without memory, and filled it with parts saved from old laptops.',
      },
      {
        title: 'Backups, because it matters now',
        text: 'Once more of my life lived on it, a failing disk stopped being an option. It’s properly backed up these days.',
      },
    ],
    specsTitle: 'The machine',
    photoAlt: 'The HP ProDesk mini PC with a drive enclosure on top',
    specs: [
      ['Model', 'HP ProDesk mini PC'],
      ['Processor', 'Intel Core i5-6500T, 4 cores at 2.5 GHz'],
      ['Memory', 'Saved from old laptops'],
    ],
    runsTitle: 'What runs on it',
    runs: [
      {
        name: 'Nextcloud',
        text: 'Syncs my password database, more than 2,000 wallpapers of art from games I love, and about 40 GB of music.',
      },
      { name: 'Snatchk', text: 'My Discord bot, which plays music and chats.', project: 'snatchk' },
      { name: 'This website', text: 'You’re looking at it.', project: 'ghosta-be' },
      {
        name: 'Game server proxy',
        text: 'Now and then I host a server for friends: Minecraft, Palworld, Satisfactory, whatever we’re playing. The mini PC is the proxy in front of it.',
      },
    ],
    quote:
      'My music streams from my own server. I get everything I like about streaming, and nobody can take a song away from me by unlisting it.',
    relatedTitle: 'It shows in what I build',
    related: [
      { project: 'ripa', text: 'fills that music library with files I keep, tagged and sorted.' },
      { project: 'b-side-index', text: 'checks my own music server while I browse.' },
      { project: 'ghosta-be', text: 'is served from that same mini PC.' },
    ],
  },
  viewer: { label: 'Photo viewer', previous: 'Previous photo', next: 'Next photo', close: 'Close' },
}

export type Messages = typeof en
