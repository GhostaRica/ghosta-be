const covers = import.meta.glob<string>('../assets/covers/*', { eager: true, import: 'default', query: '?url' })
const screenshots = import.meta.glob<string>('../assets/screenshots/*', { eager: true, import: 'default', query: '?url' })

export const coverUrl = (file: string) => covers[`../assets/covers/${file}`]
export const screenshotUrl = (file: string) => screenshots[`../assets/screenshots/${file}`]
