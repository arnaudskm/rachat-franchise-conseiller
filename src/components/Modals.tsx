import * as RadioGroup from '@radix-ui/react-radio-group'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'

export function ValidationModal({ open, onNew, onClose }: { open: boolean; onNew: () => void; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogTitle className="text-xl font-bold">Demande de souscription validée</DialogTitle>
        <DialogDescription className="mt-3 leading-6">
          La demande de souscription a bien été enregistrée. Le client va recevoir par e-mail les documents précontractuels pour finaliser sa souscription.
        </DialogDescription>
        <div className="mt-6 flex justify-end gap-3">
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
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="destructive" disabled={!reason} onClick={() => onAbandon(reason)}>Abandonner</Button>
          <Button variant="outline" disabled={!reason} onClick={() => onHold(reason)}>Mettre en attente</Button>
          <Button onClick={onCancel}>Annuler</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
