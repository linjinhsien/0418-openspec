import { useMemo, useState } from 'react';
import type { Climb, ClimbInput, ClimbResult, ClimbStyle, GradeSystem, Language, Profile } from './shared/types';
import { gradesFor } from './shared/gradeUtils';
import { climbRepository, profileRepository, storageAvailable } from './shared/repositories';
import { t } from './shared/i18n';
import { validateClimbInput, sortClimbs, mapsSearchUrl, createClimb } from './climbs/climbsService';
import { computeStats } from './dashboard/stats';
import { getSuggestions, type Suggestion } from './suggestions/suggestionsService';

type Tab = 'climbs' | 'dashboard' | 'suggestions' | 'profile';
const STYLES: ClimbStyle[] = ['bouldering', 'sport', 'trad'];

export default function App() {
  const [tab, setTab] = useState<Tab>('climbs');
  const [profile, setProfile] = useState<Profile>(() => profileRepository.load());
  const [draft, setDraft] = useState<Profile>(profile);
  const [climbs, setClimbs] = useState<Climb[]>(() => climbRepository.list());
  const [error, setError] = useState<'required' | 'invalidGrade' | null>(null);
  const [saved, setSaved] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [form, setForm] = useState<ClimbInput>({
    routeName: '', gradeSystem: profile.gradeSystem, grade: gradesFor(profile.gradeSystem)[0],
    date: new Date().toISOString().slice(0, 10), location: '', result: 'sent', notes: '',
  });
  const [maxGrade, setMaxGrade] = useState(gradesFor(profile.gradeSystem)[0]);
  const [style, setStyle] = useState<ClimbStyle>(profile.style);
  const lang = profile.language;
  const sorted = useMemo(() => sortClimbs(climbs), [climbs]);
  const stats = useMemo(() => computeStats(climbs, profile.gradeSystem), [climbs, profile.gradeSystem]);

  const persist = (next: Climb[]) => { climbRepository.saveAll(next); setClimbs(next); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateClimbInput(form);
    setError(err);
    if (err) return;
    persist([...climbs, createClimb({ ...form, routeName: form.routeName.trim() })]);
    setForm({ ...form, routeName: '', location: '', notes: '' });
  };

  return (
    <div className="app">
      <h1>{t(lang, 'appTitle')}</h1>
      <nav className="tabs">
        {(['climbs', 'dashboard', 'suggestions', 'profile'] as Tab[]).map((id) => (
          <button key={id} className={id === tab ? 'tab active' : 'tab'} onClick={() => setTab(id)}>
            {t(lang, id === 'climbs' ? 'tabClimbs' : id === 'dashboard' ? 'tabDashboard' : id === 'suggestions' ? 'tabSuggestions' : 'tabProfile')}
          </button>
        ))}
      </nav>

      {tab === 'climbs' && (
        <section>
          <form className="form" onSubmit={submit}>
            <label className="field">{t(lang, 'routeName')}
              <input value={form.routeName} onChange={(e) => setForm({ ...form, routeName: e.target.value })} /></label>
            <label className="field">{t(lang, 'gradeSystem')}
              <select value={form.gradeSystem} onChange={(e) => {
                const gradeSystem = e.target.value as GradeSystem;
                setForm({ ...form, gradeSystem, grade: gradesFor(gradeSystem)[0] });
              }}>
                <option value="v">{t(lang, 'gradeV')}</option>
                <option value="yds">{t(lang, 'gradeYds')}</option>
              </select></label>
            <label className="field">{t(lang, 'grade')}
              <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}>
                {gradesFor(form.gradeSystem).map((g) => <option key={g} value={g}>{g}</option>)}
              </select></label>
            <label className="field">{t(lang, 'date')}
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
            <label className="field">{t(lang, 'location')}
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></label>
            <label className="field">{t(lang, 'result')}
              <select value={form.result} onChange={(e) => setForm({ ...form, result: e.target.value as ClimbResult })}>
                <option value="sent">{t(lang, 'sent')}</option>
                <option value="attempt">{t(lang, 'attempt')}</option>
              </select></label>
            <label className="field">{t(lang, 'notes')}
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
            {error && <p className="errors" role="alert">{t(lang, error)}</p>}
            <button type="submit">{t(lang, 'addClimb')}</button>
          </form>
          {sorted.length === 0 ? <p>{t(lang, 'emptyClimbs')}</p> : (
            <ul className="list">
              {sorted.map((c) => (
                <li key={c.id}>
                  <strong>{c.routeName}</strong> {c.grade} · {c.date} · {t(lang, c.result)}
                  {c.location && <> · {c.location} <a href={mapsSearchUrl(c.location)} target="_blank" rel="noreferrer">{t(lang, 'mapsLink')}</a></>}
                  {' '}<button onClick={() => persist(climbs.filter((x) => x.id !== c.id))}>{t(lang, 'delete')}</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === 'dashboard' && (
        <section>
          {climbs.length === 0 ? <p>{t(lang, 'emptyDashboard')}</p> : (<>
            <p>{t(lang, 'totalClimbs')}: {stats.total}</p>
            <p>{t(lang, 'successRate')}: {stats.successRate}%</p>
            <p>{t(lang, 'highestGrade')}: {stats.highestGrade ?? '-'}</p>
            <h2>{t(lang, 'monthlyTrend')}</h2>
            <ul className="list">
              {stats.monthly.map((m) => <li key={m.month}>{m.month}: {m.sent}/{m.total}</li>)}
            </ul>
          </>)}
        </section>
      )}

      {tab === 'suggestions' && (
        <section>
          <div className="form">
            <label className="field">{t(lang, 'maxGrade')}
              <select value={maxGrade} onChange={(e) => setMaxGrade(e.target.value)}>
                {gradesFor(profile.gradeSystem).map((g) => <option key={g} value={g}>{g}</option>)}
              </select></label>
            <label className="field">{t(lang, 'style')}
              <select value={style} onChange={(e) => setStyle(e.target.value as ClimbStyle)}>
                {STYLES.map((s) => <option key={s} value={s}>{t(lang, s)}</option>)}
              </select></label>
            <button onClick={async () => setSuggestions(await getSuggestions({ gradeSystem: profile.gradeSystem, maxGrade, style }))}>
              {t(lang, 'getSuggestions')}</button>
          </div>
          <ul className="list">
            {suggestions.map((s, i) => (
              <li key={i}>{s.grade} — {t(lang, 'suggestionReason').replace('{grade}', s.grade).replace('{style}', t(lang, s.style))}</li>
            ))}
          </ul>
        </section>
      )}

      {tab === 'profile' && (
        <section>
          <form className="form" onSubmit={(e) => {
            e.preventDefault();
            profileRepository.save(draft);
            setProfile(draft);
            setMaxGrade(gradesFor(draft.gradeSystem)[0]);
            setSaved(true);
          }}>
            <label className="field">{t(lang, 'displayName')}
              <input value={draft.displayName} onChange={(e) => setDraft({ ...draft, displayName: e.target.value })} /></label>
            <label className="field">{t(lang, 'gradeSystem')}
              <select value={draft.gradeSystem} onChange={(e) => setDraft({ ...draft, gradeSystem: e.target.value as GradeSystem })}>
                <option value="v">{t(lang, 'gradeV')}</option>
                <option value="yds">{t(lang, 'gradeYds')}</option>
              </select></label>
            <label className="field">{t(lang, 'style')}
              <select value={draft.style} onChange={(e) => setDraft({ ...draft, style: e.target.value as ClimbStyle })}>
                {STYLES.map((s) => <option key={s} value={s}>{t(lang, s)}</option>)}
              </select></label>
            <label className="field">{t(lang, 'language')}
              <select value={draft.language} onChange={(e) => setDraft({ ...draft, language: e.target.value as Language })}>
                <option value="zh-TW">繁體中文</option>
                <option value="en">English</option>
              </select></label>
            <button type="submit">{t(lang, 'save')}</button>
          </form>
          {saved && <p role="status">{t(lang, 'saved')}</p>}
          {!storageAvailable() && <p className="errors" role="alert">{t(lang, 'storageUnavailable')}</p>}
        </section>
      )}
    </div>
  );
}
