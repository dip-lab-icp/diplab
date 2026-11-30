export const SITE_URL = 'https://dip-lab-icp.github.io/diplab'
export const GITHUB_ORG = 'https://github.com/dip-lab-icp'
export const HUGGINGFACE_ORG = 'https://huggingface.co/dip-lab-icp'
export const GITHUB_REPO = 'https://github.com/dip-lab-icp/diplab'
export const SCHOLAR_URL =
  'https://scholar.google.com.pk/citations?user=E4-dElIAAAAJ&hl=en'
export const PI_WEBSITE = 'https://qazimsajjad.github.io/'
export const ICP_URL = 'https://icp.edu.pk/icp/index.php'
export const MAPS_URL =
  'https://www.google.com/maps/place/Digital+Image+Processing+Lab/@34.0004554,71.4743552,17z'
export const MAPS_EMBED =
  'https://www.google.com/maps?q=34.0004554,71.4743552&z=17&output=embed'

export function asset(path) {
  return `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`
}
