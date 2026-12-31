import { zodResolver } from '@hookform/resolvers/zod'
import { CalendarDays, Info, Plus } from 'lucide-react'
import { useFieldArray, useForm, useWatch } from 'react-hook-form'
import { DocActions } from '@/components/DocLinks'
import { PageTitle } from '@/components/Layout'
import { Stepper } from '@/components/Stepper'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { AMOUNT_MAX, AMOUNT_MIN, clientSchema, formatEur, monthlyPremium, type ClientData, type ClientForm } from '@/lib/subscription'

// Simule la recherche d'entreprise par SIRET (API à brancher).
const lookupCompany = (siret: string) => (siret.replace(/\s/g, '').length === 14 ? 'Société Exemple SAS' : '')

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Card className="p-5">
    <h2 className="text-2xl font-bold">{title}</h2>
    <p className="mt-3 text-[15px]">*Données obligatoires</p>
    <div className="mt-4 flex flex-col gap-4">{children}</div>
  </Card>
)

const Row = ({ children }: { children: React.ReactNode }) => <div className="flex flex-col gap-4 sm:flex-row sm:gap-5 [&>*]:min-w-0 [&>*]:flex-1 sm:[&>*]:max-w-[calc(50%-0.625rem)]">{children}</div>
const Aside = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="rounded-lg bg-tint p-5">
    <h3 className="text-lg font-bold">{title}</h3>
    {children}
  </div>
)

export function Step2({ onPrev, onSubmit }: { onPrev: () => void; onSubmit: (d: ClientData) => void }) {
  const form = useForm<ClientForm, unknown, ClientData>({
    resolver: zodResolver(clientSchema),
    mode: 'onTouched',
    defaultValues: { civility: 'Madame', beneficiaries: [{ firstName: '', birthName: '', birthDate: '' }] },
  })
  const { register, control, handleSubmit, setValue, formState: { errors } } = form
  const { fields, append, remove } = useFieldArray({ control, name: 'beneficiaries' })
  const amount = Number(useWatch({ control, name: 'amount' }))
  const valid = amount >= AMOUNT_MIN && amount <= AMOUNT_MAX
  const monthly = valid ? monthlyPremium(amount) : null

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <PageTitle>Nouvelle adhésion</PageTitle>
      <Stepper step={2} total={2} label="Données Client" />
      <div className="mt-6 flex flex-col items-stretch gap-4 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Section title="Véhicule assuré">
            <Field label="VIN" required hint="Le VIN est le numéro d'identification unique de 17 caractères attribué à chaque véhicule lors de sa fabrication. Vous pouvez le retrouver sur la carte grise ou directement sur le véhicule." example="Exemple : VF1ABCD1234567890" error={errors.vin?.message}>
              <Input placeholder="VIN" maxLength={17} invalid={!!errors.vin} {...register('vin')} />
            </Field>
            <Row>
              <Field label="Montant financé" required example="Exemple : 10 000€" error={errors.amount?.message}>
                <div className="relative">
                  <Input type="number" inputMode="decimal" placeholder="Montant financé" invalid={!!errors.amount} {...register('amount')} />
                  <span className="absolute top-2 right-3">€</span>
                </div>
              </Field>
              <Field label="Durée du financement" required example="Exemple : 6 mois" error={errors.duration?.message}>
                <div className="flex">
                  <Input type="number" placeholder="Durée du financement" invalid={!!errors.duration} className="rounded-r-none" {...register('duration')} />
                  <span className="flex items-center rounded-r-brand border border-l-0 border-primary px-3">mois</span>
                </div>
              </Field>
            </Row>
            <Row>
              <Field label="Date d'effet du contrat" required error={errors.effectiveDate?.message}>
                <div className="relative">
                  <Input type="date" invalid={!!errors.effectiveDate} {...register('effectiveDate')} />
                  <CalendarDays size={18} className="pointer-events-none absolute top-[11px] right-3 bg-white" />
                </div>
              </Field>
            </Row>
          </Section>

          <Section title="Personne morale">
            <Row>
              <Field label="SIRET" required error={errors.siret?.message}>
                <Input
                  placeholder="784 671 695 00087"
                  invalid={!!errors.siret}
                  {...register('siret', { onChange: (e) => setValue('companyName', lookupCompany(e.target.value), { shouldValidate: true }) })}
                />
              </Field>
            </Row>
            <Field label="Raison sociale" required error={errors.companyName?.message}>
              <Input placeholder="Raison sociale" readOnly className="border-line" {...register('companyName')} />
            </Field>
          </Section>

          <Section title="Représentant personne morale">
            <Field label="Civilité" required>
              <div className="flex gap-6">
                {(['Madame', 'Monsieur'] as const).map((c) => (
                  <label key={c} className="flex cursor-pointer items-center gap-2">
                    <input type="radio" value={c} className="size-4 accent-primary" {...register('civility')} /> {c}
                  </label>
                ))}
              </div>
            </Field>
            <Field label="Prénom(s)" required error={errors.firstName?.message}><Input placeholder="Prénom(s)" {...register('firstName')} /></Field>
            <Field label="Nom de naissance" required error={errors.birthName?.message}><Input placeholder="Nom de naissance" {...register('birthName')} /></Field>
            <Field label="Nom d'usage"><Input placeholder="Nom d'usage" {...register('usageName')} /></Field>
            <Row>
              <Field label="Date de naissance" required error={errors.birthDate?.message}><Input type="date" {...register('birthDate')} /></Field>
            </Row>
            <h3 className="mt-2 text-lg font-bold">Contact</h3>
            <Row>
              <Field label="Téléphone portable" required example="Exemple : +33 6 12 34 56 78" error={errors.phone?.message}><Input type="tel" placeholder="+33 6 12 34 56 78" {...register('phone')} /></Field>
            </Row>
            <Field label="E-mail" required error={errors.email?.message}><Input type="email" placeholder="exemple@mail.fr" {...register('email')} /></Field>
          </Section>

          <Card className="p-5">
            <h2 className="text-2xl font-bold">Bénéficiaire(s) effectif(s)</h2>
            <p className="mt-2 text-[15px]">Personnes physiques détenant au moins 25% du capital de la société.</p>
            {fields.map((f, i) => (
              <div key={f.id} className="mt-4 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">Bénéficiaire {i + 1}</h3>
                  <button type="button" onClick={() => remove(i)} className="cursor-pointer text-sm underline">Supprimer</button>
                </div>
                <Field label="Prénom(s)" required error={errors.beneficiaries?.[i]?.firstName?.message}><Input {...register(`beneficiaries.${i}.firstName`)} /></Field>
                <Field label="Nom de naissance" required error={errors.beneficiaries?.[i]?.birthName?.message}><Input {...register(`beneficiaries.${i}.birthName`)} /></Field>
                <Row><Field label="Date de naissance" required error={errors.beneficiaries?.[i]?.birthDate?.message}><Input type="date" {...register(`beneficiaries.${i}.birthDate`)} /></Field></Row>
              </div>
            ))}
            <Button type="button" onClick={() => append({ firstName: '', birthName: '', birthDate: '' })} className="mt-4 h-auto min-h-8 w-full bg-info py-1">
              <Plus size={16} /> Ajouter un bénéficiaire
            </Button>
          </Card>
        </div>

        <aside className="flex w-full flex-col gap-4 lg:w-[304px] lg:shrink-0">
          <Aside title="Garantie Perte Financière">
            <p className="mt-3 pl-2 leading-6">• Vol ou destruction totale du véhicule</p>
          </Aside>
          <Aside title="Tarification">
            <p className="mt-3 text-accent">
              <b className="text-2xl">{monthly === null ? '-- ' : formatEur(monthly)}€/mois</b>{' '}
              <span className="text-primary">soit {monthly === null ? '-- ' : formatEur(monthly * 12)}€/an</span>
            </p>
            <p className="mt-3 flex items-center gap-3 leading-6"><Info size={20} className="shrink-0" strokeWidth={1.6} /> Prime calculée en fonction du montant financé</p>
          </Aside>
          <Aside title="Documents précontractuels">
            <div className="mt-3 flex items-center justify-between gap-3 leading-6"><span>Document d'information sur le produit d'assurance</span><DocActions /></div>
            <div className="mt-3 flex items-center justify-between gap-3 leading-6"><span>Notice d'information</span><DocActions /></div>
          </Aside>
        </aside>
      </div>
      <div className="mt-6 flex justify-between gap-3">
        <Button type="button" variant="outline" onClick={onPrev}>Précédent</Button>
        <Button type="submit">Valider</Button>
      </div>
    </form>
  )
}
