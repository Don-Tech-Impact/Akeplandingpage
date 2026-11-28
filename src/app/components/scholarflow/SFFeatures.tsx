import { useState } from 'react';
import { LayoutDashboard, ScanSearch, Workflow, GraduationCap, BarChart3, Lock, FileText, Languages, ArrowRight, ChevronDown } from 'lucide-react';
import { Eyebrow, SectionHeading, cardBorder } from './SFUI';
import { Reveal } from './Reveal';
import { NAVY, ORANGE, MUTED, INK, TINT } from './theme';
import { useI18n } from '../../../i18n/I18nProvider';
import type { MessageKey } from '../../../i18n/en';

type Visual = 'bars' | 'topics' | 'docs' | 'languages';

// Bento layout on large screens: 4 columns, wide tiles carry a small illustration.
const features: { icon: typeof Lock; title: MessageKey; body: MessageKey; wide?: Visual }[] = [
  { icon: LayoutDashboard, title: 'features.dashboards', body: 'features.dashboardsBody', wide: 'bars' },
  { icon: Workflow, title: 'features.supervisor', body: 'features.supervisorBody' },
  { icon: GraduationCap, title: 'features.student', body: 'features.studentBody' },
  { icon: BarChart3, title: 'features.analytics', body: 'features.analyticsBody' },
  { icon: Lock, title: 'features.security', body: 'features.securityBody' },
  { icon: ScanSearch, title: 'features.topic', body: 'features.topicBody', wide: 'topics' },
  { icon: FileText, title: 'features.guidelines', body: 'features.guidelinesBody', wide: 'docs' },
  { icon: Languages, title: 'features.language', body: 'features.languageBody', wide: 'languages' },
];

const MOBILE_VISIBLE = 4;

function TileVisual({ kind }: { kind: Visual }) {
  const { t } = useI18n();
  if (kind === 'bars') {
    return (
      <div className="flex h-20 items-end gap-2" aria-hidden="true">
        {[38, 56, 48, 72, 64, 86, 78].map((h, i) => (
          <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i === 5 ? ORANGE : '#C9D9EA' }} />
        ))}
      </div>
    );
  }
  if (kind === 'topics') {
    return (
      <ul className="space-y-1.5 text-xs" aria-hidden="true">
        {t('spot.comparisons').split('|').map((topic) => (
          <li key={topic} className="truncate rounded-md px-3 py-2" style={{ background: TINT, color: INK }}>{topic}</li>
        ))}
      </ul>
    );
  }
  if (kind === 'docs') {
    return (
      <ul className="space-y-1.5 text-xs" aria-hidden="true">
        {t('spot.docs').split('|').map((doc, i) => (
          <li key={doc} className="flex items-center justify-between gap-2 rounded-md px-3 py-2" style={{ background: TINT, color: INK }}>
            <span className="truncate">{doc}</span>
            <span className="font-semibold" style={{ color: NAVY }}>{i === 0 ? 'PDF' : 'DOCX'}</span>
          </li>
        ))}
      </ul>
    );
  }
  const [english, french] = t('spot.langNames').split('|');
  return (
    <div className="flex gap-2 text-xs font-semibold" aria-hidden="true">
      <span className="rounded-md px-3 py-2" style={{ background: NAVY, color: 'white' }}>{french}</span>
      <span className="rounded-md px-3 py-2" style={{ background: TINT, color: NAVY }}>{english}</span>
    </div>
  );
}

export function SFFeatures() {
  const { t, localizePath } = useI18n();
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="features" className="py-24 px-6" style={{ background: '#FFFFFF' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Eyebrow>{t('features.eyebrow')}</Eyebrow>
          <SectionHeading>{t('features.heading')}</SectionHeading>
        </div>

        <div id="sf-feature-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={(i % 4) * 80}
              className={`${f.wide ? 'lg:col-span-2' : ''} ${!expanded && i >= MOBILE_VISIBLE ? 'hidden md:block' : ''}`}
            >
              <div className="sf-card rounded-2xl p-7 h-full flex flex-col" style={{ border: cardBorder, background: '#FFFFFF' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: NAVY }}>
                  <f.icon size={22} style={{ color: ORANGE }} aria-hidden="true" />
                </div>
                <h3 className="sf-card-title mb-2" style={{ color: NAVY }}>{t(f.title)}</h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{t(f.body)}</p>
                {f.wide && (
                  <div className="mt-6 hidden lg:block">
                    <TileVisual kind={f.wide} />
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          {!expanded && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-controls="sf-feature-grid"
              aria-expanded={false}
              className="sf-btn sf-focus inline-flex items-center gap-2 rounded-lg border-2 px-5 py-2.5 text-sm font-semibold md:hidden"
              style={{ borderColor: NAVY, color: NAVY }}
            >
              {t('features.showAll')} <ChevronDown size={16} aria-hidden="true" />
            </button>
          )}
          <a
            href={localizePath('/features')}
            className="sf-focus inline-flex items-center gap-2 rounded py-1 text-sm font-semibold underline-offset-4 hover:underline"
            style={{ color: NAVY }}
          >
            {t('features.allLink')} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
