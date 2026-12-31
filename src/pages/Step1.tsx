import { Check, ChevronDown, ChevronUp, CircleDot, Info } from 'lucide-react'
import { useState } from 'react'
import { DocActions } from '@/components/DocLinks'
import { PageTitle } from '@/components/Layout'
import { Stepper } from '@/components/Stepper'
import { Button } from '@/components/ui/button'

const guarantees = [
  "Pas de délai d'attente, pas de délai de franchise",
  'Durée de financement de 12 à 72 mois',
  'Dans la limite de 50.000€',
  'Entre 10.000€ et 150.000€ montant financé',
]

export function Step1({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  const [open, setOpen] = useState(true)
  return (
    <>
      <PageTitle>Nouvelle adhésion</PageTitle>
      <Stepper step={1} total={2} label="Choix de la formule" />
      <div className="mt-6 rounded-lg bg-tint px-4 py-3">
        <p className="flex items-center gap-2 font-bold"><Info size={20} strokeWidth={1.6} /> Aide conseiller</p>
        <p className="mt-1 leading-6">
          Protection financière permettant de solder le financement en complétant l'indemnisation versée par l'assureur principal en cas de destruction totale ou de vol du véhicule.
        </p>
      </div>
      <div className="mt-5 w-full max-w-[464px] overflow-hidden rounded-lg border border-primary bg-background shadow-md">
        <div className="px-5 pt-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Garantie Perte Financière</h2>
            <CircleDot size={22} />
          </div>
          <p className="mt-2">• Vol ou destruction totale du véhicule</p>
          {open && (
            <>
              <ul className="mt-1 flex flex-col gap-1">
                {guarantees.map((g) => (
                  <li key={g} className="flex items-center gap-2 pl-1 text-[17px]">
                    <Check size={14} className="text-success" /> {g}
                  </li>
                ))}
              </ul>
              <div className="mt-5 mb-[26px] flex flex-col gap-3">
                {[0, 1, 2].map((i) => <hr key={i} className="border-dashed border-line" />)}
              </div>
            </>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-white px-5 py-3 text-sm">
          <span>Document d'information sur le produit d'assurance</span>
          <DocActions />
        </div>
      </div>
      <button onClick={() => setOpen(!open)} className="mt-8 flex w-full max-w-[464px] cursor-pointer items-center justify-center gap-2">
        {open ? 'Réduire les garanties' : 'Voir le détail des garanties'}
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      <div className="mt-10 flex justify-between gap-3">
        <Button variant="outline" onClick={onPrev} className="h-10 px-4">Précédent</Button>
        <Button onClick={onNext} className="h-10 px-4">Suivant</Button>
      </div>
    </>
  )
}
