import { describe, expect, it } from 'vitest';
import data from '../content/stories/stage1-story.json';
import { bareWord, makeTiles, praise, wrongBoxes } from './spelling';
import type { Story } from './types';

const story: Story = data;

describe('spelling', () => {
  it('offers every unit and distractor once', () => {
    const tiles = makeTiles(story.words.pass, () => 0.5);
    expect([...tiles].sort()).toEqual(['ar', 'p', 'a', 'ss', 's'].sort());
  });

  it('marks only the boxes that are wrong or empty', () => {
    expect(wrongBoxes(['w', 'ay', null], ['w', 'ai', 't'])).toEqual([1, 2]);
    expect(wrongBoxes(['w', 'ai', 't'], ['w', 'ai', 't'])).toEqual([]);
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
