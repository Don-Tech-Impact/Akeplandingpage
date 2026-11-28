import { Languages, Building2, FileText, LayoutDashboard } from 'lucide-react';
import { NAVY_DEEP } from './theme';
import { useI18n } from '../../../i18n/I18nProvider';
import type { MessageKey } from '../../../i18n/en';

const ITEMS: { label: MessageKey; Icon: typeof Languages }[] = [
  { label: 'proof.languages', Icon: Languages },
  { label: 'proof.isolation', Icon: Building2 },
  { label: 'proof.guidelines', Icon: FileText },
  { label: 'proof.roles', Icon: LayoutDashboard },
];

export function SFProofStrip() {
  const { t } = useI18n();
  return (
    <section aria-label={t('proof.label')} className="px-6 py-6" style={{ background: NAVY_DEEP, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <ul className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
        {ITEMS.map(({ label, Icon }) => (
          <li key={label} className="flex items-center gap-3 text-sm font-medium text-white/85">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <Icon size={17} aria-hidden="true" style={{ color: '#F4B26A' }} />
            </span>
            {t(label)}
          </li>
        ))}
      </ul>
    </section>
  );
}
