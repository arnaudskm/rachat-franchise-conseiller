// Marque blanche : changer de marque = changer de config (?brand=arval ou VITE_BRAND).
export interface Brand {
  name: string
  logoText: string
  logoSrc?: string
  colors: {
    primary: string
    accent: string
    surface: string
    tint: string
    background: string
    success: string
    info: string
    teal: string
    chartMuted: string
    dangerBg: string
    danger: string
  }
  fontFamily: string
  radius: string
}

const cnp: Brand = {
  name: 'CNP Assurances',
  logoText: 'CNP',
  logoSrc: `${import.meta.env.BASE_URL}cnp-logo.png`,
  colors: {
    primary: '#002364',
    accent: '#c1005a',
    surface: '#eff5fa',
    tint: '#dde9f5',
    background: '#f9fafa',
    success: '#397e16',
    info: '#4975ba',
    teal: '#00857d',
    chartMuted: '#78a8d8',
    dangerBg: '#fde3e3',
    danger: '#a3001f',
  },
  fontFamily: '"Raleway Variable", sans-serif',
  radius: '4px',
}

// À ajuster avec la charte Arval (couleurs, logo) : valeurs provisoires.
const arval: Brand = {
  ...cnp,
  name: 'Arval',
  logoText: 'arval',
  colors: { ...cnp.colors, primary: '#00a651', accent: '#0072bc', surface: '#f1f8f4', tint: '#dff1e7' },
}

export const brands = { cnp, arval }
const key = new URLSearchParams(window.location.search).get('brand') ?? import.meta.env.VITE_BRAND ?? 'cnp'
export const brand: Brand = brands[key as keyof typeof brands] ?? cnp

export function applyBrand(b: Brand = brand) {
  const r = document.documentElement.style
  const c = b.colors
  r.setProperty('--primary', c.primary)
  r.setProperty('--accent', c.accent)
  r.setProperty('--surface', c.surface)
  r.setProperty('--tint', c.tint)
  r.setProperty('--background', c.background)
  r.setProperty('--success', c.success)
  r.setProperty('--info', c.info)
  r.setProperty('--teal', c.teal)
  r.setProperty('--chart-muted', c.chartMuted)
  r.setProperty('--danger-bg', c.dangerBg)
  r.setProperty('--danger', c.danger)
  r.setProperty('--radius', b.radius)
  r.setProperty('--font-brand', b.fontFamily)
  document.title = `${b.name} – Souscription conseiller`
}
