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

const isMobile = () => window.matchMedia('(max-width: 1023px)').matches

export function Layout({ active, collapseOnFlow, onNavigate, children }: { active: NavKey; collapseOnFlow: boolean; onNavigate: (k: NavKey) => void; children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(collapseOnFlow || isMobile())
  const [prevFlow, setPrevFlow] = useState(collapseOnFlow)
  // Le menu se réduit au lancement d'une souscription et se rouvre à la sortie.
  if (prevFlow !== collapseOnFlow) {
    setPrevFlow(collapseOnFlow)
    setCollapsed(collapseOnFlow)
  }
  return (
    <div className="flex min-h-screen">
      <div className={cn('relative shrink-0 transition-[width] duration-200', collapsed ? 'w-[72px]' : 'w-[72px] lg:w-[260px]')}>
      <aside className={cn('flex h-full flex-col bg-surface', collapsed ? 'w-[72px]' : 'w-[260px] max-lg:absolute max-lg:inset-y-0 max-lg:left-0 max-lg:z-40 max-lg:shadow-lg')}>
        <div className={cn('flex items-start px-4 pt-4', collapsed ? 'flex-col items-center gap-3' : 'justify-between')}>
          {brand.logoSrc ? (
            <img src={brand.logoSrc} alt={brand.name} className="h-12 w-auto max-w-full object-contain" />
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
                onClick={() => {
                  if (isMobile()) setCollapsed(true)
                  if (key === 'dashboard' || key === 'subscription') onNavigate(key)
                }}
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
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-[75px] flex-wrap items-center justify-end gap-x-6 gap-y-2 px-4 text-[15px] md:pr-6">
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
        <main className="w-full flex-1 px-4 pb-10 md:px-8 xl:pr-[128px] xl:pl-[118px]">{children}</main>
        <footer className="flex min-h-9 flex-col items-center justify-center gap-y-1 sm:flex-row sm:flex-wrap px-4 py-2 text-sm">
          {footerLinks.map((l, i) => (
            <span key={l} className={cn('px-4', i > 0 && 'sm:border-l sm:border-primary')}>
              {l}
            </span>
          ))}
        </footer>
      </div>
    </div>
  )
}

export const PageTitle = ({ children, action }: { children: ReactNode; action?: ReactNode }) => (
  <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pt-[36px] pb-4">
    <h1 className="text-2xl leading-10 font-bold sm:text-[32px]">{children}</h1>
    {action}
  </div>
)
