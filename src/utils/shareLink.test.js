import { expect, it, vi } from 'vitest';
import { shareLink } from './shareLink';

const url = 'https://example.test/poem/bezam?lang=fr';

it('shares the selected translation natively', async () => {
  const share = vi.fn();
  expect(await shareLink({ share }, url, 'Title')).toBe('shared');
  expect(share).toHaveBeenCalledWith({ title: 'Title', url });
});

it('does not copy when a user cancels sharing', async () => {
  const share = vi.fn().mockRejectedValue({ name: 'AbortError' });
  const writeText = vi.fn();
  expect(await shareLink({ share, clipboard: { writeText } }, url, 'Title')).toBe('idle');
  expect(writeText).not.toHaveBeenCalled();
});

it('falls back to copying and reports permission failures', async () => {
  const writeText = vi.fn();
  expect(await shareLink({ clipboard: { writeText } }, url, 'Title')).toBe('copied');
  expect(writeText).toHaveBeenCalledWith(url);
  writeText.mockRejectedValue(new Error('permission denied'));
  expect(await shareLink({ clipboard: { writeText } }, url, 'Title')).toBe('error');
});
