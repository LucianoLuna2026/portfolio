// Fondo con degradados violeta sobre negro y barras translúcidas (referencia estética.jpg).
export function Backdrop({ variant = 'hero' }: { variant?: 'hero' | 'page' }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === 'hero'
              ? 'radial-gradient(120% 70% at 0% 0%, #4a37b8 0%, rgba(42,27,120,.55) 32%, transparent 62%), radial-gradient(90% 60% at 100% 0%, #000 0%, transparent 60%), linear-gradient(180deg, #07041a 0%, #0d0830 52%, #1a1060 100%)'
              : 'radial-gradient(90% 60% at 0% 0%, #3b2a9a 0%, rgba(42,27,120,.4) 36%, transparent 66%), linear-gradient(180deg, #07041a 0%, #0a0624 60%, #120b45 100%)',
        }}
      />
      {/* brillos que respiran: el contenedor se mueve (lo hace la GPU) y el desenfoque queda fijo
          adentro, así se calcula una sola vez y no en cada cuadro (más liviano en celulares) */}
      <div className="animate-drift absolute -bottom-[25%] left-[10%] h-[70%] w-[80%] will-change-transform">
        <div
          className="h-full w-full rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(closest-side, rgba(217,204,255,.75), rgba(155,134,242,.45) 45%, transparent 75%)',
          }}
        />
      </div>
      <div
        className="animate-drift absolute -left-[10%] top-[20%] h-[50%] w-[45%] opacity-70 will-change-transform"
        style={{ animationDirection: 'alternate-reverse' }}
      >
        <div
          className="h-full w-full rounded-full blur-3xl"
          style={{ background: 'radial-gradient(closest-side, rgba(91,67,214,.55), transparent 75%)' }}
        />
      </div>
      {/* barras inclinadas translúcidas */}
      <div
        className="absolute -top-10 right-[22%] h-[130%] w-[22%] opacity-0"
        style={{
          transform: 'skewX(-18deg)',
          background:
            'linear-gradient(180deg, rgba(120,100,235,.0) 0%, rgba(120,100,235,.18) 55%, rgba(200,185,255,.28) 100%)',
          borderRadius: '2rem',
          animation: 'bar-in 1.8s .3s cubic-bezier(.22,1,.36,1) forwards',
        }}
      />
      <div
        className="absolute -top-10 -right-[6%] h-[130%] w-[16%] opacity-0"
        style={{
          transform: 'skewX(-18deg)',
          background:
            'linear-gradient(180deg, rgba(120,100,235,.0) 0%, rgba(120,100,235,.14) 55%, rgba(200,185,255,.3) 100%)',
          borderRadius: '2rem',
          animation: 'bar-in 1.8s .6s cubic-bezier(.22,1,.36,1) forwards',
        }}
      />
    </div>
  )
}
