import { footerBrand, footerColumns, footerSignoff } from '@/data/footer';

export default function Footer() {
  return (
    <footer className="pt-[60px] pb-10">
      <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8">
        <div>
          <h4 className="font-mono text-[11px] tracking-[.22em] uppercase text-ink-soft m-0 mb-3.5">
            {footerBrand.title}
          </h4>
          <p className="font-display italic text-[28px] leading-[1.05] max-w-[22ch] m-0 text-ink">
            {footerBrand.tagline}
          </p>
        </div>
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="font-mono text-[11px] tracking-[.22em] uppercase text-ink-soft m-0 mb-3.5">
              {col.title}
            </h4>
            <ul className="list-none p-0 m-0">
              {col.links.map((link) => (
                <li key={link.label} className="py-1 text-[15px]">
                  <a
                    href={link.href}
                    className="text-ink no-underline hover:text-broth"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        className="
          flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3
          border-t-[1.5px] border-ink mt-12 pt-[18px]
          font-mono text-[11px] tracking-[.18em] uppercase
        "
      >
        <span>{footerSignoff.copyright}</span>
        <span
          className="
            inline-block border-2 border-broth text-broth
            px-3.5 py-2
            font-mono text-[11px] tracking-[.22em] uppercase
            rounded opacity-85
          "
          style={{ transform: 'rotate(-4deg)' }}
        >
          {footerSignoff.stamp}
        </span>
        <span>{footerSignoff.madeIn}</span>
      </div>
    </footer>
  );
}
