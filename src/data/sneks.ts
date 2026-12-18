const files = import.meta.glob<string>('../assets/sneks/*.webp', { eager: true, import: 'default', query: '?url' })

export interface Snek {
  id: string
  name: string
  src: string
}

/** Every snek in src/assets/sneks, named after its file: yui.webp is Yui */
export const sneks: Snek[] = Object.entries(files)
  .map(([path, src]) => {
    const id = path.split('/').pop()!.replace('.webp', '')
    return { id, name: id[0]!.toUpperCase() + id.slice(1), src }
  })
  .sort((a, b) => a.id.localeCompare(b.id))

export const snekById = (id: string) => sneks.find((snek) => snek.id === id)

/** Ghosta isn't found by peeking: poke it in the hero instead */
export const OWNER_SNEK = 'ghosta'
