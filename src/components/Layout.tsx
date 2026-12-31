import { Bell, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, IdCard, LayoutDashboard, LogOut, PenLine } from 'lucide-react'
import { useState, type ReactNode } from 'react'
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

export function Layout({ active, collapseOnFlow, onNavigate, children }: { active: NavKey; collapseOnFlow: boolean; onNavigate: (k: NavKey) => void; children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(collapseOnFlow)
  const [prevFlow, setPrevFlow] = useState(collapseOnFlow)
  // Le menu se réduit au lancement d'une souscription et se rouvre à la sortie.
  if (prevFlow !== collapseOnFlow) {
    setPrevFlow(collapseOnFlow)
    setCollapsed(collapseOnFlow)
  }
  return (
    <div className="flex min-h-screen">
      <aside className={cn('relative flex shrink-0 flex-col bg-surface transition-[width] duration-200', collapsed ? 'w-[72px]' : 'w-[260px]')}>
        <div className={cn('flex items-start px-4 pt-4', collapsed ? 'flex-col items-center gap-3' : 'justify-between')}>
          {brand.logoSrc ? (
            <img src={brand.logoSrc} alt={brand.name} className="h-9" />
          ) : (
            <span className="text-2xl font-black tracking-tight text-primary">{brand.logoText}</span>
          )}
          <button
            aria-label={collapsed ? 'Ouvrir le menu' : 'Réduire le menu'}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
            className="mt-1 flex size-5 cursor-pointer items-center justify-center rounded-md border border-primary"
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>
        <nav className="mt-[90px] flex flex-col">
          {nav.map(({ key, label, icon: Icon }) => {
            const isActive = key === active
            return (
              <button
                key={key}
                title={label}
                onClick={() => (key === 'dashboard' || key === 'subscription') && onNavigate(key)}
                className={cn(
                  'flex h-11 cursor-pointer items-center gap-3 border-r-[3px] border-transparent text-left text-lg whitespace-nowrap',
                  collapsed ? 'justify-center' : 'pl-8',
                  isActive && 'border-accent font-bold text-accent',
                )}
              >
                <Icon size={22} strokeWidth={1.6} />
                {!collapsed && label}
              </button>
            )
          })}
        </nav>
        <div className={cn('mt-auto flex flex-col gap-3 pb-4', collapsed ? 'items-center' : 'pl-7')}>
          <button title="Déconnexion" className="flex cursor-pointer items-center gap-3 text-lg whitespace-nowrap">
            <LogOut size={22} strokeWidth={1.6} /> {!collapsed && 'Déconnexion'}
          </button>
          {!collapsed && <span className="pl-12 text-xs">Version 01.02 2024</span>}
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
