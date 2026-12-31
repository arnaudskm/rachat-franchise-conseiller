import { Download, Eye } from 'lucide-react'

export const DocActions = () => (
  <span className="flex gap-3">
    <button aria-label="Consulter" className="cursor-pointer"><Eye size={20} strokeWidth={1.6} /></button>
    <button aria-label="Télécharger" className="cursor-pointer"><Download size={20} strokeWidth={1.6} /></button>
  </span>
)
