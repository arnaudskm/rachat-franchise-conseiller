import * as RadioGroup from '@radix-ui/react-radio-group'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import type { ScreeningOutcome } from '@/lib/screening'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'

const outcomes = {
  continue: {
    title: 'Demande de souscription validée',
    text: "Le client reçoit par e-mail ses documents précontractuels et dispose de 15 jours pour finaliser son adhésion via le lien « Finaliser mon adhésion ».",
  },
  suspended: {
    title: 'Dossier suspendu',
    // Message provisoire, en attente des éléments de langage de la Conformité.
    text: "Le dossier est transmis à la Conformité pour analyse. Aucun lien de poursuite de parcours ni signature électronique ne sera généré tant qu'une décision n'a pas été rendue.",
  },
  blocked: {
    title: 'Souscription impossible',
    text: "Le parcours est bloqué suite aux contrôles de conformité. Aucun lien de poursuite de parcours ne peut être envoyé et aucune signature électronique ne peut être réalisée.",
  },
} as const

export function ValidationModal({ open, outcome, onNew, onClose }: { open: boolean; outcome: ScreeningOutcome; onNew: () => void; onClose: () => void }) {
  const { title, text } = outcomes[outcome]
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogTitle className="text-xl font-bold">{title}</DialogTitle>
        <DialogDescription className="mt-3 leading-6">{text}</DialogDescription>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="outline" onClick={onNew}>Nouvelle souscription</Button>
          <Button onClick={onClose}>Fermer</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

const reasons = [
  'La communication a été rompue.',
  'Le client a raccroché.',
  'Le produit est trop cher.',
  'La souscription était trop longue.',
  "Le client n'est pas éligible.",
  'Autre.',
]

export function InterruptModal({ open, onAbandon, onHold, onCancel }: { open: boolean; onAbandon: (r: string) => void; onHold: (r: string) => void; onCancel: () => void }) {
  const [reason, setReason] = useState('')
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onCancel()}>
      <DialogContent>
        <DialogTitle className="text-xl font-bold">Interruption du parcours</DialogTitle>
        <DialogDescription className="mt-3 leading-6">Indiquez le motif de l'interruption de la souscription.</DialogDescription>
        <RadioGroup.Root value={reason} onValueChange={setReason} className="mt-4 flex flex-col gap-2">
          {reasons.map((r) => (
            <label key={r} className="flex cursor-pointer items-center gap-3 rounded-brand border border-primary px-3 py-2">
              <RadioGroup.Item value={r} className="flex size-4 items-center justify-center rounded-full border border-primary">
                <RadioGroup.Indicator className="size-2 rounded-full bg-primary" />
              </RadioGroup.Item>
              {r}
            </label>
          ))}
        </RadioGroup.Root>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="destructive" disabled={!reason} onClick={() => onAbandon(reason)}>Abandonner</Button>
          <Button variant="outline" disabled={!reason} onClick={() => onHold(reason)}>Mettre en attente</Button>
          <Button onClick={onCancel}>Annuler</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
