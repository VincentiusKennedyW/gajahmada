export default function ReservationTicket() {
  return (
    <div
      className="
        ticket-perforated
        mt-8 border-[1.5px] border-ink bg-cream
        px-[22px] py-[18px]
        grid grid-cols-[1fr_auto] gap-[18px] items-center
        shadow-ticket
      "
    >
      <div>
        <div className="font-mono text-[10px] tracking-[.2em] uppercase text-ink-soft">
          Reservasi rombongan (≥ 8 orang)
        </div>
        <div className="font-display text-[22px] leading-[1.1]">
          Pesan H-1 · konfirmasi via WA
        </div>
      </div>
      <div
        aria-hidden="true"
        className="qr-pattern w-16 h-16 border-[1.5px] border-ink"
      />
    </div>
  );
}
