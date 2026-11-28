import { useRef, useState } from 'react';
import { GraduationCap, Building2, BookOpen, Microscope, Check } from 'lucide-react';
import { INK, MUTED, BORDER, PURPLE_SOFT, SectionEyebrow } from './AkepUI';
import { NAVY } from '../scholarflow/theme';
import { useI18n } from '../../../i18n/I18nProvider';
import type { MessageKey } from '../../../i18n/en';

const cases: { id: string; icon: typeof Building2; title: MessageKey; body: MessageKey; points: MessageKey }[] = [
  { id: 'research', icon: Building2, title: 'cases.research', body: 'cases.researchBody', points: 'cases.researchPoints' },
  { id: 'deans', icon: GraduationCap, title: 'cases.deans', body: 'cases.deansBody', points: 'cases.deansPoints' },
  { id: 'faculty', icon: BookOpen, title: 'cases.faculty', body: 'cases.facultyBody', points: 'cases.facultyPoints' },
  { id: 'doctoral', icon: Microscope, title: 'cases.doctoral', body: 'cases.doctoralBody', points: 'cases.doctoralPoints' },
];

export function AkepUseCases() {
  const { t } = useI18n();
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = cases[selected];

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = selected;
    if (event.key in keys) next = (selected + keys[event.key] + cases.length) % cases.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = cases.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="use-cases" className="py-24 px-6" style={{ background: 'white' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <SectionEyebrow>{t('cases.eyebrow')}</SectionEyebrow>
          <h1 className="mt-4 sf-page-title" style={{ color: NAVY }}>
            {t('cases.heading')}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 lg:gap-8">
          <div role="tablist" aria-label={t('cases.tabsLabel')} onKeyDown={onKeyDown}
            className="grid grid-cols-2 lg:grid-cols-1 gap-2 content-start">
            {cases.map((c, i) => {
              const active = i === selected;
              return (
                <button
                  key={c.id}
                  ref={(el) => { tabs.current[i] = el; }}
                  role="tab"
                  id={`case-tab-${c.id}`}
                  aria-selected={active}
                  aria-controls={`case-panel-${c.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelected(i)}
                  className="sf-focus flex items-center gap-3 rounded-xl p-3 sm:p-4 text-left transition-colors"
                  style={active
                    ? { background: NAVY, color: 'white', border: `1px solid ${NAVY}` }
                    : { background: 'white', color: INK, border: `1px solid ${BORDER}` }}
                >
                  <span className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: active ? 'rgba(255,255,255,0.12)' : PURPLE_SOFT }}>
                    <c.icon size={19} aria-hidden="true" style={{ color: active ? '#F4B26A' : NAVY }} />
                  </span>
                  <span className="text-sm font-semibold leading-snug">{t(c.title)}</span>
                </button>
              );
            })}
          </div>

          <div
            key={current.id}
            role="tabpanel"
            id={`case-panel-${current.id}`}
            aria-labelledby={`case-tab-${current.id}`}
            tabIndex={0}
            className="sf-fade-in sf-focus rounded-2xl p-7 sm:p-9"
            style={{ background: '#F7F9FC', border: `1px solid ${BORDER}` }}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: NAVY }}>
              <current.icon size={22} aria-hidden="true" style={{ color: '#F4B26A' }} />
            </span>
            <h2 className="mt-5 sf-feature-title" style={{ color: NAVY }}>{t(current.title)}</h2>
            <p className="mt-3 sf-lead" style={{ color: MUTED }}>{t(current.body)}</p>
            <h3 className="mt-7 text-xs font-bold uppercase" style={{ color: '#B45309', letterSpacing: '0.12em' }}>
              {t('cases.pointsTitle')}
            </h3>
            <ul className="mt-4 space-y-3">
              {t(current.points).split('|').map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base" style={{ color: INK }}>
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: '#16A34A' }} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
