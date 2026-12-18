import { onMounted, ref } from 'vue'
import { OWNER_SNEK, snekById, sneks, type Snek } from '../data/sneks'

const STORAGE_KEY = 'sneks'

const caught = ref<string[]>([])
const party = ref<Snek[]>([])
let loaded = false
let endParty: ReturnType<typeof setTimeout> | undefined

function load() {
  if (loaded) return
  loaded = true
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (Array.isArray(saved)) caught.value = saved.filter((id) => typeof id === 'string' && snekById(id))
  } catch {
    // Nothing saved, or storage is blocked
  }
}

function catchSnek(id: string) {
  if (caught.value.includes(id)) return
  caught.value = [...caught.value, id]
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(caught.value))
  } catch {
    // Storage is blocked: the sneks are only kept until the page closes
  }
}

function startParty(guests: Snek[]) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  party.value = guests.filter((snek) => snek.id !== OWNER_SNEK)
  clearTimeout(endParty)
  endParty = setTimeout(() => (party.value = []), 4200)
}

function randomSneks(count: number): Snek[] {
  return sneks
    .filter((snek) => snek.id !== OWNER_SNEK)
    .sort(() => Math.random() - 0.5)
    .slice(0, count)
}

export function useSnekdex() {
  onMounted(load)
  return { caught, party, catchSnek, startParty, randomSneks, total: sneks.length, OWNER_SNEK }
}
