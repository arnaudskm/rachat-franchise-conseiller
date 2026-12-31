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
      <div className="mt-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-4">
            {kpis.map((k) => (
              <Card key={k.label} className="min-h-[120px] min-w-[200px] flex-1 px-5 py-[26px]">
                <div className={`text-[40px] leading-[44px] font-bold ${k.color}`}>{k.value}</div>
                <div className="mt-2 font-bold">{k.label}</div>
              </Card>
            ))}
          </div>
          <Card className="p-5">
            <h2 className="text-xl font-bold">Souscriptions</h2>
            <div className="mt-6 flex flex-wrap items-center gap-7">
              <div
                className="size-40 shrink-0 rounded-full"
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
      </div>
    </>
  )
}
