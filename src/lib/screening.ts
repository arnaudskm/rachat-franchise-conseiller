// Criblage LCB-FT sur la personne morale, son représentant et les bénéficiaires effectifs.
// Simulé : `?lcbft=30` force un code. À remplacer par l'appel API de conformité.
export type ScreeningCode = 10 | 20 | 30 | 40 | 50

export type ScreeningOutcome = 'continue' | 'suspended' | 'blocked'

export const outcomeOf = (code: ScreeningCode): ScreeningOutcome =>
  code <= 20 ? 'continue' : code === 30 ? 'suspended' : 'blocked'

export function screenSubscription(): ScreeningCode {
  const v = Number(new URLSearchParams(window.location.search).get('lcbft'))
  return ([10, 20, 30, 40, 50] as const).find((c) => c === v) ?? 10
}
