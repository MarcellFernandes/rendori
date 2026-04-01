interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
}

export default function Logo({ size = 'md' }: LogoProps) {
  const scale = size === 'sm' ? 0.75 : size === 'lg' ? 1.4 : 1

  return (
    <div className="flex items-center gap-2.5" style={{ transform: `scale(${scale})`, transformOrigin: 'left center' }}>
      {/* Ícone — losango com seta de crescimento */}
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        {/* Fundo do ícone */}
        <rect width="28" height="28" rx="7" fill="#c8f064" />
        {/* Linha de gráfico crescente — 3 segmentos */}
        <polyline
          points="5,20 10,14 16,17 23,8"
          stroke="#0a0a0f"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Ponto final da linha (destaque) */}
        <circle cx="23" cy="8" r="2.2" fill="#0a0a0f" />
      </svg>

      {/* Wordmark */}
      <span
        className="text-[22px] font-extrabold tracking-tight leading-none select-none"
        style={{ fontFamily: 'var(--font-syne)' }}
      >
        <span className="text-[#f0f0f0]">Rend</span><span className="text-[#c8f064]">Ori</span>
      </span>
    </div>
  )
}
