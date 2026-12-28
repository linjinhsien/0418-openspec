import type { ClimbStyle, GradeSystem } from '../shared/types';
import { isValidGrade, shiftGrade } from '../shared/gradeUtils';

export interface Suggestion {
  grade: string;
  style: ClimbStyle;
  reasonKey: 'suggestionReason';
}

export interface SuggestionInput {
  gradeSystem: GradeSystem;
  maxGrade: string;
  style: ClimbStyle;
}

export interface SuggestionProvider {
  suggest(input: SuggestionInput): Promise<Suggestion[]>;
}

const VALID_STYLES: readonly string[] = ['bouldering', 'sport', 'trad'];

export class LocalRuleProvider implements SuggestionProvider {
  async suggest(input: SuggestionInput): Promise<Suggestion[]> {
    const { gradeSystem, maxGrade, style } = input;
    if (!isValidGrade(gradeSystem, maxGrade)) {
      throw new Error(`Invalid grade: ${maxGrade}`);
    }
    if (!VALID_STYLES.includes(style as string)) {
      throw new Error(`Invalid style: ${style}`);
    }
    return [-1, 0, 1].map((delta) => ({
      grade: shiftGrade(gradeSystem, maxGrade, delta),
      style,
      reasonKey: 'suggestionReason' as const,
    }));
  }
}

export async function getSuggestions(
  input: SuggestionInput,
  provider?: SuggestionProvider,
): Promise<Suggestion[]> {
  if (provider) {
    try {
      const result = await provider.suggest(input);
      if (result && result.length > 0) return result;
    } catch {
      // fall through to local rules
    }
  }
  return new LocalRuleProvider().suggest(input);
}
