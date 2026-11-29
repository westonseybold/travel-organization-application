import type { Visit } from '@travel/shared';
import { confirm } from '@/shared/utils/confirm.util';
import type { VisitedChanges } from './VisitedEditor.types';

/**
 * Turning "visited" off makes the API delete every visit and its notes, so ask first
 * whenever there's something to lose.
 */
export function useVisitedEditor(visits: Visit[], onSave: (changes: VisitedChanges) => void) {
  return {
    setVisited: async (visited: boolean) => {
      if (!visited && visits.length) {
        const ok = await confirm(
          'Mark as not visited?',
          `This removes ${visits.length === 1 ? 'the recorded visit' : `all ${visits.length} recorded visits`} and their notes.`,
          'Remove',
        );
        if (!ok) return;
      }
      onSave({ visited });
    },
  };
}
