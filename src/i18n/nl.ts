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
  },
  server: {
    drawing: 'Een Raspberry Pi, met een pijl naar de mini-pc die hem verving',
  },
}
