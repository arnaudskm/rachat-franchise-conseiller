import { Bell, ChevronDown, ChevronLeft, ClipboardCheck, IdCard, LayoutDashboard, LogOut, PenLine } from 'lucide-react'
import type { ReactNode } from 'react'
import { brand } from '@/brand.config'
import { cn } from '@/lib/utils'

export type NavKey = 'dashboard' | 'subscription'

const nav = [
  { key: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { key: 'subscription', label: 'Souscription', icon: PenLine },
  { key: 'tasks', label: 'Corbeille de tâches', icon: ClipboardCheck },
  { key: 'clients', label: 'Fiches clients', icon: IdCard },
] as const

const footerLinks = ['Mentions légales', 'Charte de protection des données', 'Charte relative aux cookies', 'Prérequis techniques']

export function Layout({ active, onNavigate, children }: { active: NavKey; onNavigate: (k: NavKey) => void; children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="relative flex w-[260px] shrink-0 flex-col bg-surface">
        <div className="flex items-start justify-between px-4 pt-4">
          {brand.logoSrc ? (
            <img src={brand.logoSrc} alt={brand.name} className="h-9" />
          ) : (
            <span className="text-2xl font-black tracking-tight text-primary">{brand.logoText}</span>
          )}
          <button aria-label="Réduire le menu" className="mt-1 flex size-5 items-center justify-center rounded-md border border-primary">
            <ChevronLeft size={14} />
          </button>
        </div>
        <nav className="mt-[90px] flex flex-col">
          {nav.map(({ key, label, icon: Icon }) => {
            const isActive = key === active
            return (
              <button
                key={key}
                onClick={() => (key === 'dashboard' || key === 'subscription') && onNavigate(key)}
                className={cn(
                  'flex h-11 cursor-pointer items-center gap-3 border-r-[3px] border-transparent pl-8 text-left text-lg',
                  isActive && 'border-accent font-bold text-accent',
                )}
              >
                <Icon size={22} strokeWidth={1.6} />
                {label}
              </button>
            )
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-3 pb-4 pl-7">
          <button className="flex cursor-pointer items-center gap-3 text-lg">
            <LogOut size={22} strokeWidth={1.6} /> Déconnexion
          </button>
          <span className="pl-12 text-xs">Version 01.02 2024</span>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[75px] items-center justify-end gap-6 pr-6 text-[15px]">
          <span className="flex items-center gap-2">
            Prénom <b>Nom</b> <ChevronDown size={14} />
          </span>
          <Bell size={20} strokeWidth={1.6} />
          <span className="flex h-8 items-center gap-2 rounded-brand border border-primary px-2">
            <span aria-label="Français" className="flex h-4 w-5 overflow-hidden rounded-[2px]">
              <i className="w-1/3 bg-[#0055a4]" />
              <i className="w-1/3 bg-white" />
              <i className="w-1/3 bg-[#ef4135]" />
            </span>
            <ChevronDown size={14} />
          </span>
        </header>
        <main className="flex-1 pl-[118px] pr-[128px] pb-10">{children}</main>
        <footer className="flex h-9 items-center justify-center text-sm">
          {footerLinks.map((l, i) => (
            <span key={l} className={cn('px-4', i > 0 && 'border-l border-primary')}>
              {l}
            </span>
          ))}
        </footer>
      </div>
    </div>
  )
}

export const PageTitle = ({ children, action }: { children: ReactNode; action?: ReactNode }) => (
  <div className="flex items-end justify-between border-b border-line pt-[36px] pb-4">
    <h1 className="text-[32px] leading-10 font-bold">{children}</h1>
    {action}
  </div>
)
