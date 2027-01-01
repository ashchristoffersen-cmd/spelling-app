import { describe, expect, it } from 'vitest';
import extra from '../content/stories/stage1-extra-words.json';
import data from '../content/stories/stage1-story.json';
import { bareWord, praise, splitWrongly, wrongBoxes } from './spelling';
import type { Story } from './types';

const story: Story = data;

describe('spelling', () => {
  it('marks only the boxes that are wrong or empty', () => {
    expect(wrongBoxes(['w', 'ay', ''], ['w', 'ai', 't'])).toEqual([1, 2]);
    expect(wrongBoxes(['w', 'ai', 't'], ['w', 'ai', 't'])).toEqual([]);
  });

  it('tells a wrong split from a wrong spelling', () => {
    expect(splitWrongly(['p', 'as', 's'], ['p', 'a', 'ss'])).toBe(true);
    expect(splitWrongly(['p', 'a', 'ss'], ['p', 'a', 'ss'])).toBe(false);
    expect(splitWrongly(['p', 'a', 's'], ['p', 'a', 'ss'])).toBe(false);
  });

  it('praises by naming the number of sounds', () => {
    expect(praise(story.words.step)).toBe('You got all four sounds.');
  });

  it('strips punctuation from story words', () => {
    expect(bareWord('"Best')).toBe('Best');
    expect(bareWord('boot?"')).toBe('boot');
  });
});

describe('stage 1 story', () => {
  it('has words whose units rebuild them', () => {
    for (const [name, word] of Object.entries(story.words)) expect(word.g.join('')).toBe(name);
  });

  it('adds five new build words whose units rebuild them', () => {
    const names = Object.keys(extra);
    expect(names).toHaveLength(5);
    for (const [name, word] of Object.entries(extra)) {
      expect(word.g.join('')).toBe(name);
      expect(story.words[name]).toBeUndefined();
    }
  });

  it('only links to pages and words that exist, three pages per play', () => {
    const depth = (id: string): number[] => {
      const page = story.pages[id];
      expect(page).toBeDefined();
      if (!page.choices.length) return [1];
      return page.choices.flatMap((c) => {
        expect(story.words[c.word]).toBeDefined();
        return depth(c.to).map((d) => d + 1);
      });
    };
    expect(new Set(depth(story.start))).toEqual(new Set([3]));
  });
});
