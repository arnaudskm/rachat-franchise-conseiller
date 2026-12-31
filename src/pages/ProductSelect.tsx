import { Circle, CircleDot } from 'lucide-react'
import { PageTitle } from '@/components/Layout'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type Product = 'assurance' | 'factures'

const products = [
  { id: 'assurance', title: 'Produit Assurance' },
  { id: 'factures', title: 'Garantie Factures' },
] as const

export function ProductSelect({ value, onChange, onNext }: { value?: Product; onChange: (p: Product) => void; onNext: () => void }) {
  return (
    <>
      <PageTitle>Nouvelle adhésion</PageTitle>
      <div className="mt-6 rounded-lg bg-tint px-4 py-3 text-sm">Sélectionnez un produit parmi les offres ci-dessous.</div>
      <div className="mt-6 flex flex-col gap-6 md:flex-row" role="radiogroup">
        {products.map((p) => {
          const selected = value === p.id
          return (
            <button
              key={p.id}
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(p.id)}
              className={cn('flex-1 cursor-pointer rounded-lg border bg-white p-4 text-left', selected ? 'border-primary shadow-md' : 'border-line')}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">{p.title}</h2>
                {selected ? <CircleDot size={22} /> : <Circle size={22} />}
              </div>
              <p className="mt-2 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </button>
          )
        })}
      </div>
      <div className="mt-10 flex justify-end">
        <Button disabled={!value} onClick={onNext} className="h-10 w-[90px]">Suivant</Button>
      </div>
    </>
  )
}
