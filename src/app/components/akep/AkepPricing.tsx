import { ArrowRight, Check, ChevronDown, Users, Server, LifeBuoy } from 'lucide-react';
import { INK, MUTED, BORDER, PURPLE_SOFT, SectionEyebrow } from './AkepUI';
import { NAVY } from '../scholarflow/theme';
import { useI18n } from '../../../i18n/I18nProvider';
import type { MessageKey } from '../../../i18n/en';
import { useSFModal } from '../scholarflow/SFModalProvider';

const TIERS: { name: MessageKey; best: MessageKey; items: MessageKey; pilot?: boolean; featured?: boolean }[] = [
  { name: 'pricing.tier1Name', best: 'pricing.tier1Best', items: 'pricing.tier1Items', pilot: true },
  { name: 'pricing.tier2Name', best: 'pricing.tier2Best', items: 'pricing.tier2Items', featured: true },
  { name: 'pricing.tier3Name', best: 'pricing.tier3Best', items: 'pricing.tier3Items' },
];

const FAQ: [MessageKey, MessageKey][] = [
  ['pricing.q1', 'pricing.a1'],
  ['pricing.q2', 'pricing.a2'],
  ['pricing.q3', 'pricing.a3'],
  ['pricing.q4', 'pricing.a4'],
  ['pricing.q5', 'pricing.a5'],
];

export function AkepPricing({ onCta }: { onCta: () => void }) {
  const { t } = useI18n();
  const { openPilot } = useSFModal();
  return (
    <section id="pricing" className="py-24 px-6" style={{ background: '#F7F9FC' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <SectionEyebrow>{t('pricing.eyebrow')}</SectionEyebrow>
          <h1 className="mt-4 sf-page-title" style={{ color: NAVY }}>
            {t('pricing.title')}
          </h1>
          <p className="mt-5 sf-lead" style={{ color: MUTED }}>
            {t('pricing.body')}
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TIERS.map((tier) => (
            <li
              key={tier.name}
              className="flex flex-col rounded-2xl bg-white p-7"
              style={{
                border: tier.featured ? `2px solid ${NAVY}` : `1px solid ${BORDER}`,
                boxShadow: tier.featured ? '0 24px 50px -28px rgba(15,34,54,0.45)' : 'none',
              }}
            >
              <h2 className="sf-card-title" style={{ color: NAVY, fontSize: '1.35rem' }}>{t(tier.name)}</h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: MUTED }}>{t(tier.best)}</p>
              <p className="mt-5 text-sm font-semibold" style={{ color: INK }}>{t('pricing.quote')}</p>
              <ul className="mt-5 flex-1 space-y-3 border-t pt-5 text-sm" style={{ borderColor: BORDER }}>
                {t(tier.items).split('|').map((item) => (
                  <li key={item} className="flex items-start gap-2.5" style={{ color: INK }}>
                    <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: '#16A34A' }} />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={tier.pilot ? openPilot : onCta}
                className={`sf-btn mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold ${tier.featured ? 'hover:opacity-95' : 'border-2 hover:bg-[#EEF4FB]'}`}
                style={
                  tier.featured
                    ? { background: '#E8892B', color: '#122C46', boxShadow: '0 8px 22px rgba(232,137,43,0.3)' }
                    : { borderColor: NAVY, color: NAVY }
                }
              >
                {t(tier.pilot ? 'hero.pilot' : 'pricing.cta')} <ArrowRight size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-20">
          <h2 className="text-center sf-section-title" style={{ color: NAVY }}>{t('pricing.factorsTitle')}</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { label: t('pricing.population'), Icon: Users },
              { label: t('pricing.deployment'), Icon: Server },
              { label: t('pricing.support'), Icon: LifeBuoy },
            ].map(({ label, Icon }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl bg-white p-6"
                style={{ border: `1px solid ${BORDER}`, color: INK }}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: PURPLE_SOFT }}>
                  <Icon size={20} aria-hidden="true" style={{ color: NAVY }} />
                </span>
                <span className="font-semibold">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm" style={{ color: MUTED }}>
            {t('pricing.note')}
          </p>
        </div>

        <div className="mx-auto mt-20 max-w-3xl">
          <h2 className="text-center sf-section-title" style={{ color: NAVY }}>{t('pricing.faqTitle')}</h2>
          <div className="mt-8 divide-y divide-[#E3EAF2] rounded-2xl bg-white" style={{ border: `1px solid ${BORDER}` }}>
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
      </div>
    </section>
  );
}
