import { Building2, ChevronDown, History, KeyRound, ShieldCheck } from 'lucide-react';
import { INK, MUTED, BORDER, PURPLE_SOFT, SectionEyebrow } from './AkepUI';
import { NAVY } from '../scholarflow/theme';
import { useI18n } from '../../../i18n/I18nProvider';
import type { MessageKey } from '../../../i18n/en';

const PILLARS: { title: MessageKey; body: MessageKey; Icon: typeof Building2 }[] = [
  { title: 'security.isolationTitle', body: 'security.isolationBody', Icon: Building2 },
  { title: 'security.accessTitle', body: 'security.accessBody', Icon: KeyRound },
  { title: 'security.auditTitle', body: 'security.auditBody', Icon: History },
];

const FAQ: [MessageKey, MessageKey][] = [
  ['security.q1', 'security.a1'],
  ['security.q2', 'security.a2'],
  ['security.q3', 'security.a3'],
  ['security.q4', 'security.a4'],
  ['security.q5', 'security.a5'],
  ['security.q6', 'security.a6'],
  ['security.q7', 'security.a7'],
];

export function AkepSecurity() {
  const { t } = useI18n();
  return (
    <section id="security" className="py-24 px-6" style={{ background: 'white' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <SectionEyebrow>{t('security.eyebrow')}</SectionEyebrow>
          <h1 className="mt-4 sf-page-title" style={{ color: NAVY }}>
            {t('security.title')}
          </h1>
          <p className="mt-5 sf-lead" style={{ color: MUTED }}>
            {t('security.body')}
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PILLARS.map(({ title, body, Icon }) => (
            <li key={title} className="rounded-2xl p-7" style={{ border: `1px solid ${BORDER}`, background: 'white' }}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: PURPLE_SOFT }}>
                <Icon size={20} aria-hidden="true" style={{ color: NAVY }} />
              </span>
              <h2 className="mt-5 sf-card-title" style={{ color: NAVY }}>{t(title)}</h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: MUTED }}>{t(body)}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          <div className="lg:col-span-3">
            <h2 className="sf-section-title" style={{ color: NAVY }}>{t('security.faqTitle')}</h2>
            <div className="mt-6 divide-y divide-[#E3EAF2] rounded-2xl bg-white" style={{ border: `1px solid ${BORDER}` }}>
              {FAQ.map(([q, a]) => (
                <details key={q} className="group px-5 sm:px-6">
                  <summary className="sf-focus flex cursor-pointer list-none items-center justify-between gap-4 rounded py-5 font-semibold [&::-webkit-details-marker]:hidden" style={{ color: INK }}>
                    {t(q)}
                    <ChevronDown size={18} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" style={{ color: NAVY }} />
                  </summary>
                  <p className="pb-5 text-sm leading-relaxed" style={{ color: MUTED }}>{t(a)}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl p-7 lg:sticky lg:top-28" style={{ background: '#F7F9FC', border: `1px solid ${BORDER}` }}>
              <h2 className="sf-card-title" style={{ color: NAVY }}>{t('security.topics')}</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {[
                  t('security.retention'),
                  t('security.access'),
                  t('security.hosting'),
                  t('security.integration'),
                  t('security.providers'),
                  t('security.contracts'),
                ].map((topic) => (
                  <li key={topic} className="flex items-center gap-3" style={{ color: INK }}>
                    <ShieldCheck size={18} aria-hidden="true" className="shrink-0" style={{ color: '#E8892B' }} />
                    {topic}
                  </li>
                ))}
              </ul>
              <a
                href="mailto:hello@akepapp.com?subject=ScholarFlow%20security%20review"
                className="sf-btn mt-7 flex w-full items-center justify-center rounded-lg px-6 py-3 text-center text-sm font-semibold hover:opacity-95"
                style={{ background: '#E8892B', color: '#122C46', boxShadow: '0 8px 22px rgba(232,137,43,0.3)' }}
              >
                {t('security.contact')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
