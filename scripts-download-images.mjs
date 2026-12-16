// Downloads the template images into public/images (run: npm run images)
import { mkdir, writeFile } from "node:fs/promises"

const SITE = "https://kedhar-components.pages.dev/molten-ink-template/"
const files = [
  ...Array.from({ length: 12 }, (_, i) => `gadget-${String(i + 1).padStart(2, "0")}.webp`),
  "console.webp",
  "reel.webp",
  "glove.webp",
]

await mkdir("public/images", { recursive: true })
for (const f of files) {
  try {
    const res = await fetch(SITE + f)
    if (!res.ok) throw new Error("HTTP " + res.status)
    await writeFile("public/images/" + f, Buffer.from(await res.arrayBuffer()))
    console.log("saved", f)
  } catch (err) {
    console.log("FAILED", f, String(err))
  }
}
