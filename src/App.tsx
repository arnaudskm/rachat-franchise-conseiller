import { useState } from 'react'
import { InterruptModal, ValidationModal } from '@/components/Modals'
import { Layout, type NavKey } from '@/components/Layout'
import { outcomeOf, screenSubscription, type ScreeningOutcome } from '@/lib/screening'
import { Dashboard } from '@/pages/Dashboard'
import { ProductSelect, type Product } from '@/pages/ProductSelect'
import { Step1 } from '@/pages/Step1'
import { Step2 } from '@/pages/Step2'

type View = 'dashboard' | 'product' | 'step1' | 'step2'

export default function App() {
  const [view, setView] = useState<View>('dashboard')
  const [product, setProduct] = useState<Product>()
  const [done, setDone] = useState(false)
  const [outcome, setOutcome] = useState<ScreeningOutcome>('continue')
  const [pendingNav, setPendingNav] = useState<NavKey | null>(null)

  const inFlow = view !== 'dashboard'
  const reset = () => {
    setProduct(undefined)
    setPendingNav(null)
  }
  const navigate = (k: NavKey) => {
    if (k === 'dashboard' && inFlow) return setPendingNav(k)
    if (k === 'subscription' && !inFlow) setView('product')
  }
  const leave = () => {
    reset()
    setView('dashboard')
  }

  return (
    <Layout active={inFlow ? 'subscription' : 'dashboard'} collapseOnFlow={inFlow} onNavigate={navigate}>
      {view === 'dashboard' && <Dashboard onNew={() => setView('product')} />}
      {view === 'product' && <ProductSelect value={product} onChange={setProduct} onNext={() => setView('step1')} />}
      {view === 'step1' && <Step1 onPrev={() => setView('product')} onNext={() => setView('step2')} />}
      {view === 'step2' && <Step2 onPrev={() => setView('step1')} onSubmit={() => { setOutcome(outcomeOf(screenSubscription())); setDone(true) }} />}
      <ValidationModal
        open={done}
        outcome={outcome}
        onClose={() => { setDone(false); leave() }}
        onNew={() => { setDone(false); reset(); setView('product') }}
      />
      <InterruptModal open={pendingNav !== null} onCancel={() => setPendingNav(null)} onAbandon={leave} onHold={leave} />
    </Layout>
  )
}
