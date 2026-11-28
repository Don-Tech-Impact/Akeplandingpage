import { Linkedin, Mail } from 'lucide-react';
import { Eyebrow, SectionHeading, cardBorder } from './SFUI';
import { Reveal } from './Reveal';
import { NAVY, ORANGE, MUTED, INK } from './theme';
import { useI18n } from '../../../i18n/I18nProvider';
import { TEAM } from './team';

export function SFAbout() {
  const { t } = useI18n();
  const localizedTeam = TEAM.map((m) => ({ ...m, role: t(m.roleKey), bio: t(m.bioKey) }));
  return (
    <section id="about" className="py-24 px-6" style={{ background: '#FFFFFF' }}>
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14">
          <Eyebrow>{t('trust.eyebrow')}</Eyebrow>
          <SectionHeading>{t('about.heading')}</SectionHeading>
          <p className="mt-5 text-lg leading-relaxed" style={{ color: MUTED }}>
            {t('about.body')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {localizedTeam.map((m, i) => (
            <Reveal key={m.name} delay={i * 120}>
              <div
                className="rounded-2xl overflow-hidden h-full flex flex-col"
                style={{ border: cardBorder }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden" style={{ background: '#F1F5F9' }}>
                  <img
                    src={m.photo}
                    alt={m.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center top' }}
                  />
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-bold" style={{ color: NAVY, fontSize: 20 }}>
                    {m.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold" style={{ color: ORANGE }}>
                    {m.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed flex-1" style={{ color: MUTED }}>
                    {m.bio}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t('about.linkedin', { name: m.name })}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg"
                      style={{ background: 'rgba(26,60,94,0.08)', color: NAVY }}
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href={`mailto:${m.email}`}
                      aria-label={t('about.email', { name: m.name })}
                      className="inline-flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-semibold"
                      style={{ background: 'rgba(232,137,43,0.12)', color: INK }}
                    >
                      <Mail size={16} style={{ color: ORANGE }} />
                      {m.email}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
