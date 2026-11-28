import { ImageWithFallback } from '../figma/ImageWithFallback';
import { SectionEyebrow } from './AkepUI';
import { Linkedin, Mail } from 'lucide-react';
import { useI18n } from '../../../i18n/I18nProvider';
import { TEAM, type TeamMember } from '../scholarflow/team';

type Member = TeamMember & { role: string; bio: string };

function TeamCard({ member }: { member: Member }) {
  const { t } = useI18n();
  return (
    <div
      className="sf-card-dark rounded-2xl p-5 sm:p-6 lg:p-7 text-center flex flex-col items-center"
      style={{
        background: '#183553',
        border: '1px solid rgba(255,255,255,0.06)',
        boxShadow: '0 20px 50px -25px rgba(0,0,0,0.5)',
      }}
    >
      {/* Avatar — scales from 88px on mobile up to 112px on desktop */}
      <div
        className="rounded-full p-[3px] w-22 h-22 sm:w-24 sm:h-24 lg:w-28 lg:h-28 shrink-0"
        style={{
          background:
            'linear-gradient(135deg, #E8892B 0%, #F7C98F 50%, #F4B26A 100%)',
        }}
      >
        <div
          className="w-full h-full rounded-full overflow-hidden"
          style={{ background: '#122C46' }}
        >
          <ImageWithFallback
            src={member.photo}
            alt={member.name}
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      <h2 className="mt-4 text-white sf-card-title">
        {member.name}
      </h2>
      <div className="mt-1 text-sm" style={{ color: '#F4B26A' }}>
        {member.role}
      </div>
      <p
        className="mt-3 text-xs sm:text-sm leading-relaxed"
        style={{ color: 'rgba(255,255,255,0.65)' }}
      >
        {member.bio}
      </p>

      <div className="mt-5 pt-4 w-full flex flex-wrap items-center justify-center gap-2" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('about.linkedin', { name: member.name })}
          className="sf-focus flex items-center justify-center w-10 h-10 rounded-xl text-white/75 transition-colors hover:text-white hover:bg-white/10"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        >
          <Linkedin size={16} />
        </a>
        <a
          href={`mailto:${member.email}`}
          aria-label={t('about.email', { name: member.name })}
          className="sf-focus inline-flex items-center gap-2 h-10 px-3 rounded-xl text-sm text-white/80 transition-colors hover:text-white hover:bg-white/10"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        >
          <Mail size={15} style={{ color: '#F4B26A' }} aria-hidden="true" />
          <span className="break-all">{member.email}</span>
        </a>
      </div>
    </div>
  );
}

export function AkepTeam() {
  const { t } = useI18n();
  const localizedTeam: Member[] = TEAM.map((m) => ({ ...m, role: t(m.roleKey), bio: t(m.bioKey) }));
  return (
    <section
      id="team"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden"
      style={{ background: '#0F2236' }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(76,132,196,0.25) 0%, rgba(15,34,54,0) 60%)',
        }}
      />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-14 max-w-2xl mx-auto px-2">
          <SectionEyebrow dark>{t('team.eyebrow')}</SectionEyebrow>
          <h1 className="mt-4 text-white sf-page-title">
            {t('team.heading')}
          </h1>
          <p className="mt-5 sf-lead" style={{ color: 'rgba(255,255,255,0.72)' }}>
            {t('team.body')}
          </p>
        </div>

        {/* Mobile: 1 col · Tablet and up: 2 col */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {localizedTeam.map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
