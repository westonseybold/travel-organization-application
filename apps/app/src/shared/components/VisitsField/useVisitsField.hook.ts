import { useRef, useState } from 'react';
import type { Visit } from '@travel/shared';

interface Row {
  key: number;
  /** null while the date is blank. */
  date: string | null;
  notes: string;
}

const isCompleteDate = (value: string | null): value is string => !!value && /^\d{4}-\d{2}-\d{2}$/.test(value);

/** Rows with a complete date, as Visits. Blank or half-typed dates stay local. */
const toVisits = (rows: Row[]): Visit[] =>
  rows.filter((r) => isCompleteDate(r.date)).map((r) => ({ date: r.date as string, notes: r.notes.trim() }));

/**
 * Local, editable copy of the visits. It is seeded once from props and never reset from them, so a
 * save response arriving mid-typing can't overwrite what's being typed. (The page remounts the
 * field per location.)
 *
 * When changes are sent:
 * - a complete date, a cleared date, or a removed row → immediately
 * - notes → on blur (`commit`), so the API isn't hit on every keystroke
 */
export function useVisitsField(visits: Visit[], onChange: (visits: Visit[]) => void) {
  const nextKey = useRef(0);
  const newRow = (date: string | null = null, notes = ''): Row => ({ key: nextKey.current++, date, notes });

  // Start with one blank row so a freshly-visited place shows a date input straight away.
  const [rows, setRows] = useState<Row[]>(() =>
    visits.length ? visits.map((v) => newRow(v.date, v.notes)) : [newRow()],
  );

  const update = (next: Row[], send: boolean) => {
    setRows(next);
    if (send) onChange(toVisits(next));
  };

  return {
    rows,
    addRow: () => setRows((current) => [...current, newRow()]),
    changeDate: (key: number, date: string | null) =>
      update(
        rows.map((r) => (r.key === key ? { ...r, date } : r)),
        date === null || isCompleteDate(date),
      ),
    changeNotes: (key: number, notes: string) =>
      update(
        rows.map((r) => (r.key === key ? { ...r, notes } : r)),
        false,
      ),
    commit: () => onChange(toVisits(rows)),
    removeRow: (key: number) =>
      update(
        rows.filter((r) => r.key !== key),
        true,
      ),
  };
}
