// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes, useLocation } from 'react-router-dom';
import { renderWithProviders } from '@/test/renderWithProviders';
import PoemDetail from './PoemDetail';

function Location() {
  const { search, hash } = useLocation();
  return (
    <output data-testid="location">
      {search}
      {hash}
    </output>
  );
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

it('inscrit la langue choisie dans le lien en gardant les autres paramètres', async () => {
  renderWithProviders(
    <>
      <Routes>
        <Route path="/poem/:id" element={<PoemDetail />} />
      </Routes>
      <Location />
    </>,
    '/poem/bezam?lang=ce&source=catalog#lecture'
  );
  const french = await screen.findByRole('button', { name: /Франц/iu });
  await userEvent.click(french);
  expect(screen.getByTestId('location').textContent).toBe('?lang=fr&source=catalog#lecture');
});
