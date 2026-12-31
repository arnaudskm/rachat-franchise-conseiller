import { ArrowRight, ChevronDown } from 'lucide-react'
import { PageTitle } from '@/components/Layout'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const kpis = [
  { value: 147, label: 'Souscriptions validées', color: 'text-accent' },
  { value: 208, label: 'Demandes traitées', color: 'text-success' },
  { value: 132, label: 'Contrats actifs', color: 'text-teal' },
  { value: 12, label: 'Renonciations', color: 'text-info' },
]

const legend = [
  { pct: 67, label: 'Souscriptions validées', bg: 'bg-accent' },
  { pct: 21, label: 'Souscriptions mises en attente', bg: 'bg-chart-muted' },
  { pct: 12, label: 'Souscriptions abandonnées', bg: 'bg-primary' },
]

export function Dashboard({ onNew }: { onNew: () => void }) {
  return (
    <>
      <PageTitle action={<Button onClick={onNew} className="h-[42px] px-4">Nouvelle souscription</Button>}>Bonjour</PageTitle>
      <div className="mt-5 grid grid-cols-[464px_1fr] gap-4">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            {kpis.map((k) => (
              <Card key={k.label} className="h-[120px] px-5 pt-[26px]">
                <div className={`text-[40px] leading-[44px] font-bold ${k.color}`}>{k.value}</div>
                <div className="mt-2 font-bold">{k.label}</div>
              </Card>
            ))}
          </div>
          <Card className="h-[264px] p-5">
            <h2 className="text-xl font-bold">Souscriptions</h2>
            <div className="mt-6 flex items-center gap-7">
              <div
                className="size-40 rounded-full"
                style={{ background: 'conic-gradient(var(--primary) 0 12%, var(--chart-muted) 12% 33%, var(--accent) 33% 100%)', transform: 'rotate(-4deg)' }}
                role="img"
                aria-label="Répartition des souscriptions"
              />
              <ul className="flex flex-col gap-3">
                {legend.map((l) => (
                  <li key={l.label} className="flex items-center gap-3">
                    <span className={`h-6 w-6 rounded-[4px] ${l.bg}`} style={{ height: 28 }} />
                    <div className="text-sm leading-[22px]">
                      <b>{l.pct}%</b>
                      <br />
                      {l.label}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
        <Card className="h-[536px] overflow-hidden">
          <div className="flex items-center justify-between px-5 pt-[20px] pb-3">
            <h2 className="text-2xl font-bold">Corbeille de tâches</h2>
            <button className="flex cursor-pointer items-center gap-2">
              Voir plus <ArrowRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-[160px_190px_1fr] bg-tint px-5 py-[15px] text-sm font-bold">
            <span>Demande</span>
            <span>Tâche</span>
            <span className="pl-[28px]">Statut</span>
          </div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="grid h-[84px] grid-cols-[160px_190px_1fr] items-center border-b border-line px-5 last:border-0">
              <span className="leading-7">
                Souscription
                <br />-
              </span>
              <span className="pl-0 whitespace-nowrap">Mise en attente</span>
              <span className="ml-[22px] flex h-8 w-[113px] items-center justify-between rounded-brand bg-danger-bg px-2 text-danger">
                Initiée <ChevronDown size={14} />
              </span>
            </div>
          ))}
        </Card>
      </div>
    </>
  )
}
