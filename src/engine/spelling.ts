import type { Word } from './types';

/** Positions of the boxes that do not match. Empty means correct. */
export function wrongBoxes(attempt: string[], target: string[]): number[] {
  return target.flatMap((unit, i) => (attempt[i] === unit ? [] : [i]));
}

/** The letters spell the word, but some are in the wrong sound box. */
export function splitWrongly(attempt: string[], target: string[]): boolean {
  return attempt.join('') === target.join('') && wrongBoxes(attempt, target).length > 0;
}

const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];

export function praise(word: Word): string {
  return `You got all ${NUMBERS[word.g.length] ?? word.g.length} sounds.`;
}

/** The word inside a token of story text, without punctuation. */
export function bareWord(token: string): string {
  return token.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');
}
