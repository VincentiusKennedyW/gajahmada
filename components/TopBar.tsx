export default function TopBar() {
  return (
    <header
      className="
        flex items-center justify-between
        border-b-[1.5px] border-ink pb-[14px]
        font-mono text-[12px] tracking-[.08em] uppercase
      "
    >
      <div className="flex gap-2.5 items-baseline">
        <span className="w-2 h-2 bg-broth rounded-full inline-block -translate-y-px" />
        <strong className="font-medium">Gajahmada</strong>
        <span className="text-ink-soft hidden sm:inline">
          Mie Ayam &amp; Pangsit · Est. 1987
        </span>
      </div>
      <nav className="hidden md:flex gap-[22px]">
        <a href="#story"  className="nav-link text-ink no-underline">Cerita</a>
        <a href="#menu"   className="nav-link text-ink no-underline">Menu</a>
        <a href="#family" className="nav-link text-ink no-underline">Keluarga</a>
        <a href="#visit"  className="nav-link text-ink no-underline">Mampir</a>
      </nav>
      <div className="flex gap-[18px] items-center">
        <span className="live-dot border border-ink px-2.5 py-1 rounded-full bg-paper">
          Buka — Selasa
        </span>
      </div>
    </header>
  );
}
