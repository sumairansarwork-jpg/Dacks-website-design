import './Logo.css'

export default function Logo({ stacked = false, className = '' }: { stacked?: boolean; className?: string }) {
  return (
    <span className={`logo ${stacked ? 'logo--stacked' : ''} ${className}`} aria-label="Dacks On Dacks Off">
      <span className="logo__a" aria-hidden="true">Dacks</span>
      <span className="logo__on" aria-hidden="true">On</span>
      <span className="logo__b" aria-hidden="true">Dacks Off</span>
    </span>
  )
}
