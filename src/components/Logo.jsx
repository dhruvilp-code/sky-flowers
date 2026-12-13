export default function Logo({ light = false }) {
  return (
    <span className={`flex items-center gap-2.5 font-serif text-[21px] font-semibold ${light ? 'text-cream' : 'text-green'}`}>
      <span className={`grid size-9 place-items-center rounded-full text-[10px] font-sans font-semibold tracking-[0.14em] ${light ? 'bg-cream text-green' : 'bg-green text-cream'}`}>
        SKY
      </span>
      Sky Flowers
    </span>
  )
}
