import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import Page from './page';
import { useOrderStore } from './order-store';

afterEach(() => {
  cleanup();
  useOrderStore.getState().clearSelection();
  vi.unstubAllGlobals();
});

it('shows a success message after processing an order', async () => {
  const order = {
    id: 101,
    customer: 'سارا کریمی',
    status: 'pending',
    total: 1850000,
  };
  vi.stubGlobal('fetch', async (_url: string, init?: RequestInit) =>
    init?.method === 'PATCH'
      ? new Response(null, { status: 204 })
      : Response.json([order])
  );
  render(<Page />);
  fireEvent.click(await screen.findByRole('checkbox'));
  fireEvent.click(screen.getByRole('button', { name: /شروع پردازش/ }));
  expect(await screen.findByText('وضعیت سفارش‌ها تغییر کرد.')).toBeTruthy();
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
