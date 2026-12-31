import { z } from 'zod'

export const AMOUNT_MIN = 10_000
export const AMOUNT_MAX = 150_000
export const DURATION_MIN = 12
export const DURATION_MAX = 72
// Tarif provisoire : 0,08 % du montant financé par mois (8 €/mois pour 10 000 €).
export const MONTHLY_RATE = 0.0008

const required = 'Champ obligatoire'
const text = z.string().trim().min(1, required)
const eur = (n: number) => n.toLocaleString('fr-FR')

export const beneficiarySchema = z.object({
  firstName: text,
  birthName: text,
  birthDate: text,
})

// Immatriculation, marque, modèle, version : récupérés via API à partir du VIN.
// N° de contrat, assureur, période, formule/plafond, fréquence, mandat SEPA : hors parcours.
export const clientSchema = z.object({
  vin: z.string().trim().regex(/^[A-HJ-NPR-Z0-9]{17}$/i, 'Le VIN doit comporter 17 caractères (sans I, O, Q)'),
  amount: z.coerce
    .number({ error: required })
    .min(AMOUNT_MIN, `Le montant doit être compris entre ${eur(AMOUNT_MIN)}€ et ${eur(AMOUNT_MAX)}€`)
    .max(AMOUNT_MAX, `Le montant doit être compris entre ${eur(AMOUNT_MIN)}€ et ${eur(AMOUNT_MAX)}€`),
  duration: z.coerce
    .number({ error: required })
    .int()
    .min(DURATION_MIN, `La durée doit être comprise entre ${DURATION_MIN} et ${DURATION_MAX} mois`)
    .max(DURATION_MAX, `La durée doit être comprise entre ${DURATION_MIN} et ${DURATION_MAX} mois`),
  effectiveDate: text,
  siret: z.string().transform((v) => v.replace(/\s/g, '')).pipe(z.string().regex(/^\d{14}$/, 'Le SIRET doit comporter 14 chiffres')),
  companyName: text,
  civility: z.enum(['Madame', 'Monsieur']),
  firstName: text,
  birthName: text,
  usageName: z.string().optional(),
  birthDate: text,
  phone: z.string().trim().regex(/^(\+33|0)\s?[1-9](\s?\d{2}){4}$/, 'Numéro de téléphone invalide'),
  email: z.string().trim().email('Adresse e-mail invalide'),
  beneficiaries: z.array(beneficiarySchema),
})

export type ClientForm = z.input<typeof clientSchema>
export type ClientData = z.output<typeof clientSchema>

export const monthlyPremium = (amount: number) => amount * MONTHLY_RATE
export const formatEur = (n: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })
