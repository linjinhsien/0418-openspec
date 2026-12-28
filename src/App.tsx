import { useMemo, useState } from 'react';
import type { Climb, ClimbInput, ClimbResult, GradeSystem } from './shared/types';
import { gradesFor } from './shared/gradeUtils';
import { climbRepository, profileRepository } from './shared/repositories';
import { t } from './shared/i18n';
import { validateClimbInput, sortClimbs, mapsSearchUrl, createClimb } from './climbs/climbsService';

export default function App() {
  const [profile] = useState(() => profileRepository.load());
  const lang = profile.language;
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

  return (
    <main className="app">
      <h1>{t(lang, 'appTitle')}</h1>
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
    </main>
  );
}
