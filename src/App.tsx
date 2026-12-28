import { useMemo, useState } from 'react';
import type { Climb, ClimbInput, ClimbResult, ClimbStyle, GradeSystem, Language, Profile } from './shared/types';
import { gradesFor } from './shared/gradeUtils';
import { climbRepository, profileRepository, storageAvailable } from './shared/repositories';
import { t } from './shared/i18n';
import { validateProfile, normalizeProfile } from './profile/profileService';
import { validateClimbInput, sortClimbs, mapsSearchUrl, createClimb } from './climbs/climbsService';
import { computeStats } from './dashboard/stats';
import { getSuggestions, type Suggestion } from './suggestions/suggestionsService';

type Tab = 'climbs' | 'dashboard' | 'suggestions' | 'profile';
const STYLES: ClimbStyle[] = ['bouldering', 'sport', 'trad'];

export default function App() {
  const [tab, setTab] = useState<Tab>('climbs');
  const [profile, setProfile] = useState<Profile>(() => profileRepository.load());
  const [draft, setDraft] = useState<Profile>(() => profileRepository.load());
  const [profileError, setProfileError] = useState(false);
  const [saved, setSaved] = useState(false);
  const [storageOk] = useState(() => storageAvailable());
  const lang = tab === 'profile' ? draft.language : profile.language;
  const [climbs, setClimbs] = useState<Climb[]>(() => climbRepository.list());
  const [error, setError] = useState<'required' | 'invalidGrade' | null>(null);
  const [form, setForm] = useState<ClimbInput>({
    routeName: '',
    gradeSystem: profile.gradeSystem,
    grade: gradesFor(profile.gradeSystem)[0],
    date: new Date().toISOString().slice(0, 10),
    location: '',
    result: 'sent',
    notes: '',
  });
  const sorted = useMemo(() => sortClimbs(climbs), [climbs]);
  const stats = useMemo(() => computeStats(climbs), [climbs]);
  const [maxGrade, setMaxGrade] = useState(gradesFor(profile.gradeSystem)[0]);
  const [style, setStyle] = useState<ClimbStyle>(profile.style ?? 'bouldering');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  const persist = (next: Climb[]) => {
    climbRepository.saveAll(next);
    setClimbs(next);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateClimbInput(form);
    setError(err);
    if (err) return;
    persist([...climbs, createClimb({ ...form, routeName: form.routeName.trim() })]);
    setForm({ ...form, routeName: '', location: '', notes: '' });
  };

  const remove = (id: string) => {
    if (!window.confirm(t(lang, 'confirmDelete'))) return;
    persist(climbs.filter((c) => c.id !== id));
  };

  const updateDraft = (patch: Partial<Profile>) => {
    setDraft({ ...draft, ...patch });
    setSaved(false);
  };

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateProfile(draft)) {
      setProfileError(true);
      setSaved(false);
      return;
    }
    const next = normalizeProfile(draft);
    profileRepository.save(next);
    setProfile(next);
    setDraft(next);
    setProfileError(false);
    setSaved(true);
    setMaxGrade(gradesFor(next.gradeSystem)[0]);
    if (next.style) setStyle(next.style);
  };

  return (
    <main className="app">
      <h1>{t(lang, 'appTitle')}</h1>
      {profile.displayName && <p>{profile.displayName}</p>}
      <nav className="tabs">
        <button type="button" className={tab === 'climbs' ? 'tab active' : 'tab'} onClick={() => setTab('climbs')}>
          {t(lang, 'tabClimbs')}
        </button>
        <button type="button" className={tab === 'dashboard' ? 'tab active' : 'tab'} onClick={() => setTab('dashboard')}>
          {t(lang, 'tabDashboard')}
        </button>
        <button type="button" className={tab === 'suggestions' ? 'tab active' : 'tab'} onClick={() => setTab('suggestions')}>
          {t(lang, 'tabSuggestions')}
        </button>
        <button type="button" className={tab === 'profile' ? 'tab active' : 'tab'} onClick={() => setTab('profile')}>
          {t(lang, 'tabProfile')}
        </button>
      </nav>
      {!storageOk && <p className="errors" role="alert">{t(lang, 'storageUnavailable')}</p>}

      {tab === 'dashboard' && (
        <section>
          {climbs.length === 0 ? (
            <>
              <p>{t(lang, 'emptyDashboard')}</p>
              <button type="button" onClick={() => setTab('climbs')}>{t(lang, 'goAddClimb')}</button>
            </>
          ) : (
            <>
              <p>{t(lang, 'totalClimbs')}: {stats.total}</p>
              <p>{t(lang, 'successRate')}: {stats.successRate}%</p>
              <p>{t(lang, 'highestGrade')} (V): {stats.highestBySystem.v ?? t(lang, 'noData')}</p>
              <p>{t(lang, 'highestGrade')} (YDS): {stats.highestBySystem.yds ?? t(lang, 'noData')}</p>
              <h2>{t(lang, 'monthlyTrend')}</h2>
              <ul className="list">
                {stats.monthly.map((m) => (
                  <li key={m.month}>
                    {m.month}: {m.sent}/{m.total}
                    {m.highestV && <> · V {m.highestV}</>}
                    {m.highestYds && <> · YDS {m.highestYds}</>}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      {tab === 'suggestions' && (
        <section>
          <div className="form">
            <label className="field">
              {t(lang, 'maxGrade')}
              <select value={maxGrade} onChange={(e) => setMaxGrade(e.target.value)}>
                {gradesFor(profile.gradeSystem).map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </label>
            <label className="field">
              {t(lang, 'style')}
              <select value={style} onChange={(e) => setStyle(e.target.value as ClimbStyle)}>
                {STYLES.map((st) => (
                  <option key={st} value={st}>{t(lang, st)}</option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={async () =>
                setSuggestions(await getSuggestions({ gradeSystem: profile.gradeSystem, maxGrade, style }))
              }
            >
              {t(lang, 'getSuggestions')}
            </button>
          </div>
          <ul className="list">
            {suggestions.map((sg, i) => (
              <li key={i}>
                {sg.grade} — {t(lang, 'suggestionReason').replace('{grade}', sg.grade).replace('{style}', t(lang, sg.style))}
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === 'profile' && (
        <section>
          <form className="form" onSubmit={saveProfile}>
            <label className="field">
              {t(lang, 'displayName')}
              <input value={draft.displayName} onChange={(e) => updateDraft({ displayName: e.target.value })} />
            </label>
            <label className="field">
              {t(lang, 'gradeSystem')}
              <select
                value={draft.gradeSystem}
                onChange={(e) => updateDraft({ gradeSystem: e.target.value as GradeSystem })}
              >
                <option value="v">{t(lang, 'gradeV')}</option>
                <option value="yds">{t(lang, 'gradeYds')}</option>
              </select>
            </label>
            <label className="field">
              {t(lang, 'style')}
              <select
                value={draft.style ?? ''}
                onChange={(e) => updateDraft({ style: e.target.value === '' ? null : (e.target.value as ClimbStyle) })}
              >
                <option value="">{t(lang, 'styleUnset')}</option>
                {STYLES.map((s) => (
                  <option key={s} value={s}>{t(lang, s)}</option>
                ))}
              </select>
            </label>
            <label className="field">
              {t(lang, 'language')}
              <select value={draft.language} onChange={(e) => updateDraft({ language: e.target.value as Language })}>
                <option value="zh-TW">繁體中文</option>
                <option value="en">English</option>
              </select>
            </label>
            {profileError && <p className="errors" role="alert">{t(lang, 'invalidDisplayName')}</p>}
            <button type="submit">{t(lang, 'save')}</button>
          </form>
          {saved && <p role="status">{t(lang, 'saved')}</p>}
        </section>
      )}

      {tab === 'climbs' && (
        <section>
          <form className="form" onSubmit={submit}>
            <label className="field">
              {t(lang, 'routeName')}
              <input value={form.routeName} onChange={(e) => setForm({ ...form, routeName: e.target.value })} />
            </label>
            <label className="field">
              {t(lang, 'gradeSystem')}
              <select
                value={form.gradeSystem}
                onChange={(e) => {
                  const gradeSystem = e.target.value as GradeSystem;
                  setForm({ ...form, gradeSystem, grade: gradesFor(gradeSystem)[0] });
                }}
              >
                <option value="v">{t(lang, 'gradeV')}</option>
                <option value="yds">{t(lang, 'gradeYds')}</option>
              </select>
            </label>
            <label className="field">
              {t(lang, 'grade')}
              <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}>
                {gradesFor(form.gradeSystem).map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </label>
            <label className="field">
              {t(lang, 'date')}
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </label>
            <label className="field">
              {t(lang, 'location')}
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </label>
            <label className="field">
              {t(lang, 'result')}
              <select value={form.result} onChange={(e) => setForm({ ...form, result: e.target.value as ClimbResult })}>
                <option value="sent">{t(lang, 'sent')}</option>
                <option value="attempt">{t(lang, 'attempt')}</option>
              </select>
            </label>
            <label className="field">
              {t(lang, 'notes')}
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </label>
            {error && <p className="errors" role="alert">{t(lang, error)}</p>}
            <button type="submit">{t(lang, 'addClimb')}</button>
          </form>
          {sorted.length === 0 ? (
            <p>{t(lang, 'emptyClimbs')}</p>
          ) : (
            <ul className="list">
              {sorted.map((c) => (
                <li key={c.id}>
                  <strong>{c.routeName}</strong> {c.grade} · {c.date} · {t(lang, c.result)}
                  {c.location && (
                    <>
                      {' · '}{c.location}{' '}
                      <a href={mapsSearchUrl(c.location)} target="_blank" rel="noreferrer">{t(lang, 'mapsLink')}</a>
                    </>
                  )}{' '}
                  <button type="button" onClick={() => remove(c.id)}>{t(lang, 'delete')}</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
