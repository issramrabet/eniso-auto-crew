// Finds the pictures/videos you drop in  src/assets/projects/<slug>/
//   cover.(jpg|png|webp)  → card picture
//   demo.(mp4|webm)       → demo video
// Vite scans the folder at build time, so a missing file simply means "no media yet".

const files = import.meta.glob(
  '/src/assets/projects/*/*.{jpg,jpeg,png,webp,avif,mp4,webm,JPG,JPEG,PNG,WEBP,MP4,WEBM}',
  { eager: true, query: '?url', import: 'default' },
)

const bySlug = {}
for (const [path, url] of Object.entries(files)) {
  const parts = path.split('/')
  const slug = parts[parts.length - 2]
  const file = parts[parts.length - 1]
  const name = file.replace(/\.[^.]+$/, '').toLowerCase()
  const isVideo = /\.(mp4|webm)$/i.test(file)

  bySlug[slug] ??= { cover: null, video: null }
  if (isVideo && name === 'demo') bySlug[slug].video = url
  if (!isVideo && name === 'cover') bySlug[slug].cover = url
}

export function getProjectMedia(slug) {
  return bySlug[slug] ?? { cover: null, video: null }
}
