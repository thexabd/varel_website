export function SiteFooter() {
  return (
    <footer className="relative z-20 mt-auto flex flex-wrap items-center justify-center gap-[clamp(16px,4vw,36px)] border-t border-cream/[0.12] px-[clamp(24px,6vw,80px)] py-[clamp(26px,4vh,36px)] text-[10.5px] uppercase tracking-[0.2em] text-cream/45">
      <a
        href="https://instagram.com/varel.club"
        className="transition-colors hover:text-glow"
      >
        Instagram
      </a>
      <a
        href="mailto:varel.skin@gmail.com"
        className="transition-colors hover:text-glow"
      >
        Email
      </a>
      <span>&copy; 2026 Varel</span>
    </footer>
  );
}
