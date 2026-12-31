// Marque blanche : changer de marque = changer de config (?brand=arval ou VITE_BRAND).
export interface Brand {
  name: string
  logoText: string
  logoSrc?: string
  colors: {
    primary: string
    ink: string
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
  colors: {
    primary: '#002364',
    ink: '#002364',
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

// Vert Arval (#00915A, source Brandfetch). Les autres valeurs sont dérivées : à confirmer avec la charte.
const arval: Brand = {
  ...cnp,
  name: 'Arval',
  logoText: 'arval',
  colors: {
    ...cnp.colors,
    primary: '#00915a',
    ink: '#1d2b26',
    accent: '#00704a',
    surface: '#edf6f1',
    tint: '#d8ece3',
    success: '#00915a',
    info: '#2f7f9e',
    teal: '#00915a',
    chartMuted: '#7cc4a4',
    danger: '#b3261e',
  },
}

export const brands = { cnp, arval }
const key = new URLSearchParams(window.location.search).get('brand') ?? import.meta.env.VITE_BRAND ?? 'arval'
export const brand: Brand = brands[key as keyof typeof brands] ?? cnp

export function applyBrand(b: Brand = brand) {
  const r = document.documentElement.style
  const c = b.colors
  r.setProperty('--primary', c.primary)
  r.setProperty('--ink', c.ink)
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
