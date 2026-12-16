export async function shareLink(browser, url, title) {
  if (browser.share) {
    try {
      await browser.share({ title, url });
      return 'shared';
    } catch (error) {
      if (error?.name === 'AbortError') return 'idle';
    }
  }

  try {
    await browser.clipboard.writeText(url);
    return 'copied';
  } catch {
    return 'error';
  }
}
