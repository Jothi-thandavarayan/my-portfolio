// Drop files into src/assets/ and rebuild; they are picked up automatically.
const images = import.meta.glob('./assets/images/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })
const certs = import.meta.glob('./assets/certificates/*.{jpg,jpeg,png,webp,pdf}', { eager: true, query: '?url', import: 'default' })
export { default as resumeUrl } from './assets/resume/Jothi_T_Resume.pdf?url'

const find = (map, name) => {
  const key = Object.keys(map).find((k) => k.split('/').pop().replace(/\.\w+$/, '').toLowerCase() === name)
  return key ? { url: map[key], pdf: key.toLowerCase().endsWith('.pdf') } : null
}
export const image = (name) => find(images, name)
export const certificate = (name) => find(certs, name)
