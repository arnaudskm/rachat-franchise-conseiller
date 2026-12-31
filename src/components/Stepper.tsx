export function Stepper({ step, total, label }: { step: number; total: number; label: string }) {
  return (
    <div className="mt-7">
      <p className="text-sm">
        Étape {step}/{total} <span className="mx-1">•</span> {label}
      </p>
      <div className="mt-3 h-2 rounded-full bg-line" role="progressbar" aria-valuenow={step} aria-valuemax={total}>
        <div className="h-full rounded-full bg-primary" style={{ width: `${(step / total) * 100}%` }} />
      </div>
    </div>
  )
}
