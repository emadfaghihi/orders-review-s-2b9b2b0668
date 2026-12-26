import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import Page from './page';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('shows the returned orders', async () => {
  vi.stubGlobal('fetch', async () =>
    Response.json([
      {
        id: 101,
        customer: 'سارا کریمی',
        city: 'تهران',
        total: 1850000,
        status: 'pending',
      },
    ])
  );
  render(<Page />);
  expect(await screen.findByText('سارا کریمی')).toBeTruthy();
});
