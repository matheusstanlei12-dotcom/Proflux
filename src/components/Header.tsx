import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems } from "../data/site";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/[0.78] backdrop-blur-2xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a href="#inicio" onClick={closeMenu} className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-lg border border-cyanGlow/25 bg-white/5 shadow-glow">
            <img
              src="/images/proflux-logo.jpeg"
              alt="Logo da Proflux Tecnologia"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="hidden leading-none sm:block">
            <span className="block text-sm font-semibold uppercase tracking-normal text-white">
              Proflux
            </span>
            <span className="mt-1 block text-xs uppercase tracking-normal text-cyan-200">
              Tecnologia
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="hidden items-center gap-2 rounded-lg bg-cyanGlow px-5 py-3 text-sm font-bold text-ink shadow-[0_0_30px_rgba(25,217,255,0.28)] transition hover:-translate-y-0.5 hover:bg-white lg:inline-flex"
        >
          Falar com especialista
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <button
          type="button"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsOpen((current) => !current)}
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-ink/[0.96] px-5 py-5 shadow-card lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-base font-medium text-slate-200 transition hover:bg-white/[0.08] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={closeMenu}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-cyanGlow px-5 py-3 text-sm font-bold text-ink"
            >
              Falar com especialista
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
