import { useEffect, useMemo, useRef, useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { submitContact, submitWaitlist } from '../../lib/api';
import { NAVY, ORANGE, ON_ORANGE, INK, MUTED, BORDER } from './theme';
import { useI18n } from '../../../i18n/I18nProvider';
import type { MessageKey } from '../../../i18n/en';

interface SFModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'pilot' | 'demo';
}

const roles: MessageKey[] = [
  'modal.student', 'modal.supervisor', 'modal.graduate', 'modal.research',
  'modal.department', 'modal.leadership', 'modal.ict', 'modal.procurement',
  'modal.other', 'modal.preferNot',
];
const NOT_COUNTRIES = new Set(['EU', 'EZ', 'UN', 'ZZ', 'QO', 'XA', 'XB']);

// Localised country suggestions; the field stays free text.
function countryNames(language: string) {
  const names = new Intl.DisplayNames([language], { type: 'region', fallback: 'none' });
  const list: string[] = [];
  for (let a = 65; a < 91; a++) {
    for (let b = 65; b < 91; b++) {
      const code = String.fromCharCode(a, b);
      const label = !NOT_COUNTRIES.has(code) && names.of(code);
      if (label) list.push(label);
    }
  }
  return list.sort((x, y) => x.localeCompare(y, language));
}

type Field = 'name' | 'email' | 'org' | 'role' | 'whatsapp';

const goals: MessageKey[] = [
  'modal.goalResearch', 'modal.goalSupervision', 'modal.goalDepartment',
  'modal.goalReporting', 'modal.goalOther',
];

export function SFModal({ isOpen, onClose, mode }: SFModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [role, setRole] = useState('');
  const [country, setCountry] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [goal, setGoal] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const { t, language, localizePath } = useI18n();
  const navigate = useNavigate();
  const countries = useMemo(() => (isOpen ? countryNames(language) : []), [isOpen, language]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement;
    dialogRef.current?.querySelector<HTMLElement>('input')?.focus();
    return () => {
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isPilot = mode === 'pilot';
  const title = t(isPilot ? 'modal.pilotTitle' : 'modal.demoTitle');
  const close = () => {
    setTouched({});
    onClose();
  };
  const errors: Partial<Record<Field, MessageKey>> = {
    name: name.trim() ? undefined : 'modal.errRequired',
    email: !email.trim() ? 'modal.errRequired' : /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? undefined : 'modal.errEmail',
    org: org.trim() ? undefined : 'modal.errRequired',
    role: role ? undefined : 'modal.errRole',
    whatsapp:
      !whatsapp.trim() ||
      (/^\+?[0-9\s()-]{6,24}$/.test(whatsapp.trim()) && whatsapp.replace(/\D/g, '').length >= 6 && whatsapp.replace(/\D/g, '').length <= 15)
        ? undefined
        : 'modal.errPhone',
  };
  const shown = (field: Field) => (touched[field] ? errors[field] : undefined);
  const blur = (field: Field) => () => setTouched((previous) => ({ ...previous, [field]: true }));
  const fieldProps = (field: Field) => ({
    onBlur: blur(field),
    'aria-invalid': shown(field) ? true : undefined,
    'aria-describedby': shown(field) ? `sf-err-${field}` : undefined,
  });
  const ErrorText = ({ field }: { field: Field }) =>
    shown(field) ? (
      <p id={`sf-err-${field}`} className="text-xs" style={{ color: '#B42318', marginTop: 4 }}>
        {t(shown(field)!)}
      </p>
    ) : null;
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const invalid = (Object.keys(errors) as Field[]).filter((field) => errors[field]);
    if (invalid.length) {
      setTouched({ name: true, email: true, org: true, role: true, whatsapp: true });
      const order: Field[] = ['name', 'email', 'role', 'whatsapp', 'org'];
      const first = order.find((field) => errors[field]);
      dialogRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setIsSubmitting(true);
    const details = {
      name: name.trim(), email: email.trim(), institution: org.trim(),
      role, country: country.trim(), whatsapp: whatsapp.trim() || undefined, goal, language, formType: 'institutional' as const,
    };
    try {
      if (isPilot) {
        await submitWaitlist({
          ...details, challenge: message.trim(), source: 'ScholarFlow institutional pilot enquiry',
        });
      } else {
        await submitContact({
          ...details, subject: 'ScholarFlow demo request', message: message.trim(),
        });
      }
      setName('');
      setEmail('');
      setOrg('');
      setRole('');
      setCountry('');
      setWhatsapp('');
      setGoal('');
      setMessage('');
      setTouched({});
      onClose();
      navigate(localizePath('/thank-you'), { state: { email: details.email } });
    } catch (error) {
      console.error('Request submission failed:', error);
      toast.error(language === 'fr' ? t('modal.failure') : error instanceof Error ? error.message : t('modal.failure'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = { borderColor: BORDER, backgroundColor: '#FFFFFF', color: INK } as const;
  const inputClass = 'mt-1 w-full px-4 py-3 rounded-lg border transition-colors hover:border-[#C9D6E3] aria-[invalid=true]:border-[#B42318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3C5E]';
  const sectionTitle = 'text-xs font-bold uppercase pt-2';
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      const elements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
      );
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4"
      style={{ backgroundColor: 'rgba(17,24,39,0.55)', backdropFilter: 'blur(6px)' }}
      onClick={close}>
      <div ref={dialogRef} onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}
        className="sf-fade-in relative w-full max-w-md max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl p-6 sm:p-8"
        style={{ background: '#FFFFFF', boxShadow: '0 30px 80px -20px rgba(17,24,39,0.4)' }}
        role="dialog" aria-modal="true" aria-labelledby="sf-modal-title">
        <button type="button" onClick={close} className="sf-focus absolute top-4 right-4 rounded-md p-1 transition-colors hover:bg-[#F2F6FA]"
          style={{ color: MUTED }} aria-label={t('modal.close')}>
          <X size={20} />
        </button>
          <>
            <h2 id="sf-modal-title" className="font-bold pr-8 sf-card-title" style={{ color: NAVY, fontSize: 21 }}>{title}</h2>
            <p className="mt-2 text-sm" style={{ color: MUTED }}>{t(isPilot ? 'modal.pilotIntro' : 'modal.demoIntro')}</p>
            <form onSubmit={submit} noValidate className="mt-6 space-y-3" aria-busy={isSubmitting}>
              <p className={sectionTitle} style={{ color: '#B45309', letterSpacing: '0.12em' }}>{t('modal.sectionYou')}</p>
              <label className="block text-sm font-medium" style={{ color: NAVY }}>
                {t('modal.name')} *
                <input type="text" required pattern=".*\S.*" maxLength={200} autoComplete="name" value={name}
                  onChange={(e) => setName(e.target.value)} className={inputClass} style={inputStyle} {...fieldProps('name')} data-field="name" />
              </label>
              <ErrorText field="name" />
              <label className="block text-sm font-medium" style={{ color: NAVY }}>
                {t('modal.email')} *
                <input type="email" required autoComplete="email" inputMode="email" value={email}
                  onChange={(e) => setEmail(e.target.value)} className={inputClass} style={inputStyle} {...fieldProps('email')} data-field="email" />
              </label>
              <ErrorText field="email" />
              <label className="block text-sm font-medium" style={{ color: NAVY }}>
                {t('modal.role')} *
                <select required value={role} onChange={(e) => setRole(e.target.value)} className={inputClass} style={inputStyle} {...fieldProps('role')} data-field="role">
                  <option value="">{t('modal.roleOptional')}</option>
                  {roles.map((item) => <option key={item} value={t(item)}>{t(item)}</option>)}
                </select>
              </label>
              <ErrorText field="role" />
              <label className="block text-sm font-medium" style={{ color: NAVY }}>
                {t('modal.whatsapp')}
                <input type="tel" inputMode="tel" autoComplete="tel" maxLength={30} value={whatsapp}
                  placeholder="+224 620 00 00 00"
                  onChange={(e) => setWhatsapp(e.target.value)} className={inputClass} style={inputStyle}
                  {...fieldProps('whatsapp')} data-field="whatsapp"
                  aria-describedby={shown('whatsapp') ? 'sf-err-whatsapp' : 'sf-hint-whatsapp'} />
              </label>
              {shown('whatsapp') ? <ErrorText field="whatsapp" /> : (
                <p id="sf-hint-whatsapp" className="text-xs" style={{ color: MUTED, marginTop: 4 }}>{t('modal.whatsappHint')}</p>
              )}

              <p className={sectionTitle} style={{ color: '#B45309', letterSpacing: '0.12em' }}>{t('modal.sectionInstitution')}</p>
              <label className="block text-sm font-medium" style={{ color: NAVY }}>
                {t('modal.institution')} *
                <input type="text" required pattern=".*\S.*" maxLength={200} autoComplete="organization" value={org}
                  onChange={(e) => setOrg(e.target.value)} className={inputClass} style={inputStyle} {...fieldProps('org')} data-field="org" />
              </label>
              <ErrorText field="org" />
              <label className="block text-sm font-medium" style={{ color: NAVY }}>
                {t('modal.country')}
                <input type="text" autoComplete="country-name" maxLength={100} value={country} list="sf-countries"
                  onChange={(e) => setCountry(e.target.value)} className={inputClass} style={inputStyle} />
                <datalist id="sf-countries">
                  {countries.map((c) => <option key={c} value={c} />)}
                </datalist>
              </label>

              <p className={sectionTitle} style={{ color: '#B45309', letterSpacing: '0.12em' }}>{t('modal.sectionGoal')}</p>
              <fieldset>
                <legend className="text-sm font-medium" style={{ color: NAVY }}>{t('modal.goal')}</legend>
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {goals.map((item) => {
                    const selected = goal === t(item);
                    return (
                      <label key={item}
                        className="flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#1A3C5E]"
                        style={{ borderColor: selected ? ORANGE : BORDER, background: selected ? '#FDF3E7' : '#FFFFFF', color: INK }}>
                        <input type="radio" name="goal" value={t(item)} checked={selected} onChange={(e) => setGoal(e.target.value)} className="accent-[#B45309]" />
                        {t(item)}
                      </label>
                    );
                  })}
                </div>
                {goal && <button type="button" onClick={() => setGoal('')} className="sf-focus mt-2 rounded py-1 text-sm underline" style={{ color: NAVY }}>{t('modal.goalClear')}</button>}
              </fieldset>
              <label className="block text-sm font-medium" style={{ color: NAVY }}>
                {t('modal.messageOptional')}
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} rows={3}
                  className={`${inputClass} resize-y`} style={inputStyle} />
              </label>
              <p className="text-xs" style={{ color: MUTED }}>{t('modal.privacy')}</p>
              <div className="sticky -bottom-6 sm:-bottom-8 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 bg-white px-6 sm:px-8 pt-3 pb-6 sm:pb-8" style={{ boxShadow: '0 -12px 16px -12px rgba(15,34,54,0.18)' }}>
                <button type="submit" disabled={isSubmitting}
                  className="sf-btn inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-lg font-semibold hover:opacity-95 disabled:cursor-wait disabled:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ background: ORANGE, color: ON_ORANGE, boxShadow: '0 6px 16px rgba(232,137,43,0.35)' }}>
                  {isSubmitting && <Loader2 size={17} className="animate-spin" aria-hidden="true" />}
                  {t(isSubmitting ? 'modal.sending' : isPilot ? 'modal.sendPilot' : 'modal.sendDemo')}
                </button>
              </div>
            </form>
          </>
      </div>
    </div>
  );
}
