import React, { useState, useEffect } from 'react';
import { Menu, X, Flag, MessageSquare, Instagram, Phone } from 'lucide-react';
import { PILOT_PROFILE } from '../data/pilotData';

interface NavbarProps {
  onOpenSponsorModal?: (tierId?: string) => void;
  onOpenAdminDashboard?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenSponsorModal,
  onOpenAdminDashboard,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (height > 0) {
        setScrollProgress((winScroll / height) * 100);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Secret shortcut: Ctrl + Shift + A or Cmd + Shift + A to open admin
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        if (onOpenAdminDashboard) {
          onOpenAdminDashboard();
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onOpenAdminDashboard]);

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Sobre Ciro', href: '#sobre-ciro' },
    { label: 'Trayectoria', href: '#trayectoria' },
    { label: 'Logros', href: '#logros' },
    { label: 'Proyecto 2027', href: '#proyecto-2027' },
    { label: 'Espacios & Sponsors', href: '#sponsors' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#08090C]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3'
            : 'bg-gradient-to-b from-[#08090C]/90 via-[#08090C]/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo & Driver ID */}
            <a
              href="#inicio"
              onClick={(e) => handleLinkClick(e, '#inicio')}
              className="flex items-center gap-3 group"
            >
              <div 
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  if (onOpenAdminDashboard) onOpenAdminDashboard();
                }}
                title={PILOT_PROFILE.name}
                className="w-10 h-10 sm:w-11 sm:h-11 bg-red-600 rounded-sm flex items-center justify-center font-black text-xl italic text-white shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform duration-200 cursor-pointer"
              >
                #38
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-red-500 transition-colors uppercase italic font-racing">
                  {PILOT_PROFILE.name}
                </span>
                <span className="text-[10px] tracking-wider text-neutral-400 uppercase font-mono">
                  {PILOT_PROFILE.category} · {PILOT_PROFILE.championship}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="px-3 py-1.5 text-xs xl:text-sm font-semibold tracking-wide text-neutral-300 hover:text-white transition-colors uppercase hover:bg-white/5 rounded-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={PILOT_PROFILE.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-neutral-300 hover:text-green-400 hover:bg-white/5 rounded-sm transition-colors"
                title="Escribinos por WhatsApp"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a
                href="#sponsors"
                onClick={(e) => handleLinkClick(e, '#sponsors')}
                className="relative inline-flex items-center justify-center px-4 py-2 text-xs uppercase font-extrabold tracking-wider text-white bg-red-600 hover:bg-red-500 transition-all rounded-sm shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:translate-y-[-1px] font-racing italic"
              >
                <Flag className="w-3.5 h-3.5 mr-1.5" />
                Convertite en Sponsor
              </a>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href="#sponsors"
                onClick={(e) => handleLinkClick(e, '#sponsors')}
                className="px-3 py-1.5 text-[11px] font-extrabold uppercase bg-red-600 text-white rounded-sm font-racing italic"
              >
                Sponsor
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-neutral-300 hover:text-white rounded-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                aria-label="Abrir menú"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 h-[2px] bg-red-600 transition-all duration-150" style={{ width: `${scrollProgress}%` }} />
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#08090C]/98 backdrop-blur-xl lg:hidden flex flex-col pt-24 pb-8 px-6 overflow-y-auto">
          <div className="flex flex-col gap-3 divide-y divide-white/10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="pt-3 pb-1 text-base font-bold uppercase tracking-wider text-neutral-200 hover:text-red-500 transition-colors font-racing"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
            <a
              href="#sponsors"
              onClick={(e) => handleLinkClick(e, '#sponsors')}
              className="w-full py-3 text-center text-sm uppercase font-extrabold tracking-wider text-white bg-red-600 hover:bg-red-500 rounded-sm font-racing italic shadow-lg shadow-red-600/30"
            >
              Convertite en Sponsor de Ciro
            </a>

            <div className="flex items-center justify-center gap-6 pt-4 text-neutral-400">
              <a
                href={PILOT_PROFILE.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs hover:text-green-400"
              >
                <Phone className="w-4 h-4 text-green-500" />
                {PILOT_PROFILE.whatsappFormatted}
              </a>
              <a
                href={PILOT_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs hover:text-pink-400"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                {PILOT_PROFILE.instagram}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
