import type { Location, Visit } from '@travel/shared';

export type VisitedChanges = Partial<Pick<Location, 'visited' | 'visits'>>;

export interface VisitedEditorProps {
  visited: boolean;
  visits: Visit[];
  /** Receives only the changed fields; the page persists them. */
  onSave: (changes: VisitedChanges) => void;
}
