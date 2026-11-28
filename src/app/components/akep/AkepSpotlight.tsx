import { useEffect, useState } from 'react';
import { Check, FileText, Sparkles, Users, BarChart3, BookOpen, Languages, FileType } from 'lucide-react';
import { INK, MUTED, PURPLE, BORDER, PURPLE_SOFT, SectionEyebrow } from './AkepUI';
import { NAVY } from '../scholarflow/theme';
import { useI18n } from '../../../i18n/I18nProvider';

interface Spot {
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  id: string;
  mock: 'submission' | 'duplicate' | 'supervisor' | 'reporting' | 'guidelines' | 'language';
}

const spots: Spot[] = [
  {
    eyebrow: 'Submissions',
    title: 'Every dissertation in one queue',
    body:
      'Replace email threads, paper forms, and shared drives with a structured submission flow that captures metadata, supervisors, and committee members at the source.',
    bullets: [
      'Configurable submission forms per faculty',
      'Auto-validated metadata and formatting checks',
      'Versioned uploads with audit trail',
      'Status tracking visible to student, supervisor, and dean',
    ],
    id: 'submissions',
    mock: 'submission',
  },
  {
    eyebrow: 'Topic review',
    title: 'Review potential topic overlap',
    body:
      'Compare a proposed research topic with existing topics to help academic staff review potential overlap. Chapter plagiarism scanning is coming soon.',
    bullets: [
      'Compare proposed topics with existing topics',
      'Support academic review of potential topic overlap',
      'Keep academic decisions with authorized staff',
    ],
    id: 'topic-review',
    mock: 'duplicate',
  },
  {
    eyebrow: 'Supervisor Matching',
    title: 'Match students to supervisors that actually fit',
    body:
      'ScholarFlow helps institutions consider topical fit, current load, and availability when coordinating supervisor assignments.',
    bullets: [
      'Topical fit from supervisor publications',
      'Live workload caps and term availability',
      'Auto-notifications and acceptance tracking',
      'Manual override with full reasoning logged',
    ],
    id: 'supervision',
    mock: 'supervisor',
  },
  {
    eyebrow: 'Reporting',
    title: 'Reporting for institutional review',
    body:
      'Use workflow activity, dashboards, and available exports to review postgraduate research progress and prepare institutional reporting.',
    bullets: [
      'Pre-built templates for accreditation cycles',
      'CSV / PDF exports with audit signature',
      'Faculty, supervisor, and program-level dashboards',
      'Historical comparisons across terms',
    ],
    id: 'reporting',
    mock: 'reporting',
  },
  { eyebrow: '', title: '', body: '', bullets: [], id: 'guidelines', mock: 'guidelines' },
  { eyebrow: '', title: '', body: '', bullets: [], id: 'languages', mock: 'language' },
];

function MockSubmission() {
  const { t } = useI18n();
  const names = t('spot.names').split('|');
  const statuses = t('spot.status').split('|');
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: 'white', border: `1px solid ${BORDER}` }}
    >
      <div className="flex items-center gap-2 text-sm" style={{ color: MUTED }}>
        <FileText size={14} style={{ color: PURPLE }} /> {t('spot.queue')}
      </div>
      <div className="mt-4 space-y-2">
        {[
          { name: 'A. Diallo — Applied ML in agriculture', status: 'In AI review', tone: 'review' },
          { name: 'M. Okonkwo — Public health policy', status: 'Awaiting supervisor', tone: 'wait' },
          { name: 'L. Bensalem — Computational linguistics', status: 'Accepted', tone: 'ok' },
          { name: 'K. Nyong\'o — Water systems modeling', status: 'Flagged: overlap', tone: 'warn' },
        ].map((r, i) => (
          <div
            key={r.name}
            className="flex items-center justify-between text-sm rounded-lg px-3 py-2"
            style={{ background: '#F7F9FC' }}
          >
            <span style={{ color: INK }}>{names[i]}</span>
            <span
              className="text-xs px-2 py-0.5 rounded"
              style={
                r.tone === 'ok'
                  ? { background: '#E6F7EE', color: '#0B6B3A' }
                  : r.tone === 'warn'
                  ? { background: '#FFF1E0', color: '#B45309' }
                  : r.tone === 'review'
                  ? { background: PURPLE_SOFT, color: PURPLE }
                  : { background: '#EEF1F8', color: '#3F3F52' }
              }
            >
              {statuses[i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockDuplicate() {
  const { t } = useI18n();
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: 'white', border: `1px solid ${BORDER}` }}
    >
      <div className="flex items-center gap-2 text-sm" style={{ color: MUTED }}>
        <Sparkles size={14} style={{ color: PURPLE }} /> {t('spot.check')}
      </div>
      <div className="mt-4">
        <div className="text-sm" style={{ color: INK }}>
          {t('spot.example')}
        </div>
        <div className="text-xs mt-0.5" style={{ color: MUTED }}>
          {t('spot.illustration')}
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {t('spot.comparisons').split('|').map((d) => (
          <div key={d} className="text-xs" style={{ color: INK }}>{d}</div>
        ))}
      </div>
    </div>
  );
}

function MockSupervisor() {
  const { t } = useI18n();
  const subjects = t('spot.subjects').split('|');
  const rows = [
    { name: 'Prof. M. Sow', match: 96, load: '3 / 8', topic: 'Applied ML' },
    { name: 'Dr. F. Ndiaye', match: 89, load: '5 / 8', topic: 'AgriTech' },
    { name: 'Prof. K. Bâ', match: 74, load: '7 / 8', topic: 'Data Science' },
  ];
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: 'white', border: `1px solid ${BORDER}` }}
    >
      <div className="flex items-center gap-2 text-sm" style={{ color: MUTED }}>
        <Users size={14} style={{ color: PURPLE }} /> {t('spot.matching')}
      </div>
      <div className="mt-4 space-y-2">
        {rows.map((r, i) => (
          <div
            key={r.name}
            className="flex items-center gap-3 rounded-lg p-3"
            style={{
              border: i === 0 ? `1px solid ${PURPLE}` : `1px solid ${BORDER}`,
              background: i === 0 ? PURPLE_SOFT : 'white',
            }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm"
              style={{ background: `linear-gradient(135deg, ${PURPLE}, #4C84C4)` }}
            >
              {r.name.split(' ').slice(-1)[0][0]}
            </div>
            <div className="flex-1 text-sm" style={{ color: INK }}>
              <div>{r.name}</div>
              <div className="text-xs" style={{ color: MUTED }}>
                {subjects[i]} · {t('spot.load')} {r.load}
              </div>
            </div>
            <div className="text-sm" style={{ color: PURPLE }}>
              {r.match}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockReporting() {
  const { t, language } = useI18n();
  const labels = t('spot.stats').split('|');
  const bars = [42, 60, 55, 78, 70, 88, 84];
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: 'white', border: `1px solid ${BORDER}` }}
    >
      <div className="flex items-center gap-2 text-sm" style={{ color: MUTED }}>
        <BarChart3 size={14} style={{ color: PURPLE }} /> {t('spot.lastWeeks')}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 mb-4">
        {[
          { v: '1,284', l: 'Active' },
          { v: '312', l: 'In review' },
          { v: '8,420', l: 'Completed' },
        ].map((k, i) => (
          <div
            key={k.l}
            className="rounded-lg p-3"
            style={{ background: '#F7F9FC' }}
          >
            <div className="text-lg" style={{ color: INK }}>
              {language === 'fr' ? new Intl.NumberFormat('fr-FR').format(Number(k.v.replaceAll(',', ''))) : k.v}
            </div>
            <div className="text-xs" style={{ color: MUTED }}>
              {labels[i]}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-2 h-24">
        {bars.map((b, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm"
            style={{
              height: `${b}%`,
              background: `linear-gradient(180deg, #4C84C4 0%, ${PURPLE} 100%)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function MockGuidelines() {
  const { t } = useI18n();
  const docs = t('spot.docs').split('|');
  const formats = ['PDF', 'DOCX', 'DOCX'];
  return (
    <div className="rounded-xl p-5" style={{ background: 'white', border: `1px solid ${BORDER}` }}>
      <div className="flex items-center gap-2 text-sm" style={{ color: MUTED }}>
        <BookOpen size={14} style={{ color: PURPLE }} /> {t('spot.docsTitle')}
      </div>
      <div className="mt-4 space-y-2">
        {docs.map((doc, i) => (
          <div key={doc} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm" style={{ background: '#F7F9FC' }}>
            <FileType size={16} style={{ color: formats[i] === 'PDF' ? '#B42318' : '#1D4ED8' }} />
            <span className="flex-1" style={{ color: INK }}>{doc}</span>
            <span className="rounded px-2 py-0.5 text-xs font-semibold" style={{ background: '#EEF4FB', color: NAVY }}>{formats[i]}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 text-xs" style={{ color: MUTED }}>{t('spot.audience')}</div>
    </div>
  );
}

function MockLanguage() {
  const { t } = useI18n();
  const [english, french] = t('spot.langNames').split('|');
  const Row = ({ label, active }: { label: string; active: 'en' | 'fr' }) => (
    <div className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm" style={{ background: '#F7F9FC' }}>
      <span style={{ color: INK }}>{label}</span>
      <span className="flex rounded-md p-0.5 text-xs font-semibold" style={{ background: '#EEF4FB' }}>
        {(['en', 'fr'] as const).map((code) => (
          <span key={code} className="rounded px-2.5 py-1" style={code === active ? { background: NAVY, color: 'white' } : { color: NAVY }}>
            {code === 'en' ? english : french}
          </span>
        ))}
      </span>
    </div>
  );
  return (
    <div className="rounded-xl p-5" style={{ background: 'white', border: `1px solid ${BORDER}` }}>
      <div className="flex items-center gap-2 text-sm" style={{ color: MUTED }}>
        <Languages size={14} style={{ color: PURPLE }} /> {t('spot.langTitle')}
      </div>
      <div className="mt-4 space-y-2">
        <Row label={t('spot.langUser')} active="fr" />
        <Row label={t('spot.langDefault')} active="en" />
      </div>
    </div>
  );
}

function Mock({ kind }: { kind: Spot['mock'] }) {
  if (kind === 'submission') return <MockSubmission />;
  if (kind === 'duplicate') return <MockDuplicate />;
  if (kind === 'supervisor') return <MockSupervisor />;
  if (kind === 'guidelines') return <MockGuidelines />;
  if (kind === 'language') return <MockLanguage />;
  return <MockReporting />;
}

export function AkepSpotlight() {
  const { t } = useI18n();
  const translations = [
    { text: t('spot.submission'), bullets: t('spot.submissionBullets') },
    { text: t('spot.topic'), bullets: t('spot.topicBullets') },
    { text: t('spot.supervisor'), bullets: t('spot.supervisorBullets') },
    { text: t('spot.reporting'), bullets: t('spot.reportingBullets') },
    { text: t('spot.guidelines'), bullets: t('spot.guidelinesBullets') },
    { text: t('spot.language'), bullets: t('spot.languageBullets') },
  ];
  const localizedSpots = spots.map((spot, index) => {
    const [eyebrow, title, body] = translations[index].text.split('|');
    return { ...spot, eyebrow, title, body, bullets: translations[index].bullets.split('|') };
  });
  const [active, setActive] = useState(spots[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-35% 0px -55% 0px' }
    );
    spots.forEach((spot) => {
      const el = document.getElementById(spot.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navLink = (s: (typeof localizedSpots)[number], compact = false) => {
    const current = active === s.id;
    return (
      <a
        key={s.id}
        href={`#${s.id}`}
        aria-current={current ? 'true' : undefined}
        className={`sf-focus block whitespace-nowrap rounded-lg text-sm font-medium transition-colors ${compact ? 'px-3 py-1.5' : 'px-3 py-2'}`}
        style={current ? { background: compact ? NAVY : '#EEF4FB', color: compact ? 'white' : NAVY } : { color: MUTED }}
      >
        {s.eyebrow}
      </a>
    );
  };

  return (
    <section className="pt-24 pb-16 px-6" style={{ background: '#F7F9FC' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <SectionEyebrow>{t('spot.eyebrow')}</SectionEyebrow>
          <h1 className="mt-4 sf-page-title" style={{ color: NAVY }}>
            {t('spot.heading')}
          </h1>
        </div>

        <nav
          aria-label={t('spot.navLabel')}
          className="lg:hidden sticky top-[72px] z-30 -mx-6 mb-10 overflow-x-auto px-6 py-3"
          style={{ background: 'rgba(247,249,252,0.95)', backdropFilter: 'blur(8px)', borderBottom: `1px solid ${BORDER}` }}
        >
          <div className="flex gap-1.5">{localizedSpots.map((s) => navLink(s, true))}</div>
        </nav>

        <div className="lg:grid lg:grid-cols-[200px_1fr] lg:gap-12">
          <nav aria-label={t('spot.navLabel')} className="hidden lg:block">
            <div className="sticky top-28">
              <p className="mb-3 px-3 text-xs font-bold uppercase" style={{ color: '#B45309', letterSpacing: '0.12em' }}>
                {t('spot.navLabel')}
              </p>
              <div className="space-y-1 border-l pl-2" style={{ borderColor: BORDER }}>{localizedSpots.map((s) => navLink(s))}</div>
            </div>
          </nav>

          <div className="space-y-20">
            {localizedSpots.map((s, i) => {
              const flip = i % 2 === 1;
              return (
                <div
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-36 grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-10 items-center"
                >
                  <div className={flip ? 'xl:order-2' : ''}>
                    <SectionEyebrow>{s.eyebrow}</SectionEyebrow>
                    <h2 className="mt-3 sf-feature-title" style={{ color: NAVY }}>
                      {s.title}
                    </h2>
                    <p className="mt-3 sf-lead" style={{ color: MUTED }}>
                      {s.body}
                    </p>
                    <ul className="mt-6 space-y-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm" style={{ color: INK }}>
                          <Check size={16} style={{ color: PURPLE }} className="mt-0.5 shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={flip ? 'xl:order-1' : ''}>
                    <div
                      className="rounded-2xl p-3"
                      style={{
                        background: 'white',
                        border: `1px solid ${BORDER}`,
                        boxShadow: '0 30px 60px -30px rgba(15,34,54,0.35)',
                      }}
                    >
                      <Mock kind={s.mock} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
