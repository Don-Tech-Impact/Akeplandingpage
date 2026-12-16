import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { Menu, X, ChevronDown, LayoutGrid, PanelsTopLeft, Workflow, Users, Building2, LogIn } from 'lucide-react';
import { SFLogo } from './SFUI';
import { NAVY, ORANGE, ON_ORANGE } from './theme';
import { useI18n } from '../../../i18n/I18nProvider';
import { LanguageSwitch } from '../../../i18n/LanguageSwitch';
import type { MessageKey } from '../../../i18n/en';

const SECTIONS: { label: MessageKey; id: string; page?: string }[] = [
  { label: 'nav.features', id: 'features' },
  { label: 'nav.dashboards', id: 'dashboards' },
  { label: 'nav.how', id: 'how-it-works' },
  { label: 'nav.universities', id: 'universities', page: '/universities' },
  { label: 'nav.security', id: 'security', page: '/security' },
  { label: 'nav.pricing', id: 'pricing', page: '/pricing' },
  { label: 'nav.about', id: 'about' },
  { label: 'nav.contact', id: 'contact' },
];

const PRODUCT: { label: MessageKey; desc: MessageKey; page?: string; id?: string; Icon: typeof LayoutGrid }[] = [
  { label: 'nav.features', desc: 'nav.featuresDesc', page: '/features', Icon: LayoutGrid },
  { label: 'nav.dashboards', desc: 'nav.dashboardsDesc', id: 'dashboards', Icon: PanelsTopLeft },
  { label: 'nav.how', desc: 'nav.howDesc', page: '/how-it-works', Icon: Workflow },
  { label: 'nav.useCases', desc: 'nav.useCasesDesc', page: '/use-cases', Icon: Users },
  { label: 'nav.universities', desc: 'nav.universitiesDesc', page: '/universities', Icon: Building2 },
];

const PRIMARY: { label: MessageKey; page: string; id?: string }[] = [
  { label: 'nav.security', page: '/security' },
  { label: 'nav.pricing', page: '/pricing' },
  { label: 'nav.about', page: '/about', id: 'about' },
];

const SIGN_IN_URL = 'https://dash.staging.akepapp.com';

export function SFNav({ isHome = true, onDemo }: { isHome?: boolean; onDemo: () => void }) {
  const [scrolled, setScrolled] = useState(!isHome);
  const [productOpen, setProductOpen] = useState(false);
  const productRef = useRef<HTMLDivElement>(null);
  const productButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { t, localizePath } = useI18n();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target) && !menuButtonRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!productOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !productRef.current?.contains(event.target)) setProductOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProductOpen(false);
        productButtonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [productOpen]);

  useEffect(() => {
    setProductOpen(false);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  const solid = scrolled;
  const linkHref = (id: string) => (isHome ? `#${id}` : `${localizePath('/')}#${id}`);
  const isCurrent = (page?: string, id?: string) =>
    (page !== undefined && pathname.replace(/\/$/, '') === localizePath(page)) || (isHome && id !== undefined && active === id);
  const productCurrent = PRODUCT.some((p) => isCurrent(p.page, p.id));

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: solid ? NAVY : 'transparent',
        boxShadow: solid ? '0 2px 16px rgba(17,24,39,0.12)' : 'none',
      }}
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4" style={{ height: 72 }}>
        <a href={isHome ? '#top' : localizePath('/')} aria-label={t('nav.home')} className="shrink-0">
          <SFLogo light />
        </a>

        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          <div ref={productRef} className="relative">
            <button
              ref={productButtonRef}
              type="button"
              onClick={() => setProductOpen((previous) => !previous)}
              aria-expanded={productOpen}
              aria-controls="product-menu"
              className="sf-focus inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-white/10"
              style={{ color: productCurrent || productOpen ? ORANGE : 'rgba(255,255,255,0.85)' }}
            >
              {t('nav.product')}
              <ChevronDown size={15} aria-hidden="true" className="transition-transform" style={{ transform: productOpen ? 'rotate(180deg)' : 'none' }} />
            </button>
            {productOpen && (
              <div
                id="product-menu"
                className="sf-fade-in absolute left-0 top-full mt-2 w-[540px] rounded-2xl bg-white p-3"
                style={{ boxShadow: '0 24px 60px -20px rgba(15,34,54,0.45)', border: '1px solid #E3EAF2' }}
              >
                <ul className="grid grid-cols-2 gap-1">
                  {PRODUCT.map(({ label, desc, page, id, Icon }) => (
                    <li key={label}>
                      <a
                        href={page ? localizePath(page) : linkHref(id!)}
                        onClick={() => setProductOpen(false)}
                        aria-current={isCurrent(page, id) ? 'page' : undefined}
                        className="sf-focus group flex gap-3 rounded-xl p-3 transition-colors hover:bg-[#F2F6FA]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: '#EEF4FB' }}>
                          <Icon size={18} aria-hidden="true" style={{ color: NAVY }} />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold" style={{ color: NAVY }}>{t(label)}</span>
                          <span className="mt-0.5 block text-xs leading-snug" style={{ color: '#4B5563' }}>{t(desc)}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {PRIMARY.map((item) => {
            const current = isCurrent(item.page, item.id);
            return (
              <a
                key={item.page}
                href={localizePath(item.page)}
                aria-current={current ? 'page' : undefined}
                className="sf-focus rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-white/10"
                style={{ color: current ? ORANGE : 'rgba(255,255,255,0.85)' }}
              >
                {t(item.label)}
              </a>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSwitch />
          <a
            href={SIGN_IN_URL}
            className="sf-focus inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-white/10"
            style={{ borderColor: 'rgba(255,255,255,0.45)' }}
          >
            <LogIn size={16} aria-hidden="true" />
            {t('nav.signIn')}
          </a>
          <button
            onClick={onDemo}
            className="sf-btn sf-focus px-4 py-2.5 rounded-lg text-sm font-semibold hover:opacity-95 whitespace-nowrap"
            style={{ background: ORANGE, color: ON_ORANGE, boxShadow: '0 4px 14px rgba(232,137,43,0.4)' }}
          >
            {t('nav.demo')}
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-2 sm:gap-3 shrink-0">
          <LanguageSwitch />
          <a
            href={SIGN_IN_URL}
            aria-label={t('nav.signIn')}
            className="sf-focus hidden min-[360px]:inline-flex h-9 w-9 md:h-auto md:w-auto items-center justify-center gap-1.5 rounded-lg border md:px-3 md:py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-white/10"
            style={{ borderColor: 'rgba(255,255,255,0.45)' }}
          >
            <LogIn size={16} aria-hidden="true" />
            <span className="hidden md:inline">{t('nav.signIn')}</span>
          </a>
          <button
            onClick={onDemo}
            className="hidden sm:block px-4 py-2 rounded-lg text-xs font-semibold"
            style={{ background: ORANGE, color: ON_ORANGE }}
          >
            {t('nav.demo')}
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((previous) => !previous)}
            aria-label={t('nav.menu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ color: '#FFFFFF' }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="lg:hidden absolute top-[72px] right-4 sm:right-6 w-[calc(100vw-2rem)] max-w-xs rounded-xl p-4 flex flex-col gap-1 max-h-[calc(100dvh-88px)] overflow-y-auto"
          style={{ background: NAVY, boxShadow: '0 12px 30px rgba(0,0,0,0.25)' }}
        >
          <button onClick={() => { setOpen(false); onDemo(); }} className="sm:hidden py-2.5 text-left text-sm font-semibold" style={{ color: ORANGE }}>
            {t('nav.demo')}
          </button>
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={s.page ? localizePath(s.page) : linkHref(s.id)}
              onClick={() => setOpen(false)}
              className="py-2.5 text-sm font-medium"
              style={{ color: 'rgba(255,255,255,0.85)' }}
            >
              {t(s.label)}
            </a>
          ))}
          <a
            href={SIGN_IN_URL}
            className="sf-focus mt-2 inline-flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            style={{ borderColor: 'rgba(255,255,255,0.45)' }}
          >
            <LogIn size={16} aria-hidden="true" />
            {t('nav.signIn')}
          </a>
        </div>
      )}
    </nav>
  );
}
