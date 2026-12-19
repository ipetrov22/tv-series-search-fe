import { describe, expect, it } from 'vitest';
import { htmlToText } from '@/utils/htmlToText';

describe('htmlToText', () => {
  it('removes tags and decodes entities', () => {
    expect(htmlToText('<p><b>First</b> &amp; Second</p>')).toBe('First & Second');
  });

  it('keeps paragraphs on separate lines', () => {
    expect(htmlToText('<p>First</p><p>Second</p>')).toBe('First\nSecond');
  });
});
