import { afterEach, expect, it, vi } from 'vitest';
import { DELETE, GET } from './route';

afterEach(() => {
  vi.unstubAllEnvs();
  DELETE();
});

it.each([
  { dataset: 'preview', count: 3, pending: [101] },
  { dataset: 'review', count: 7, pending: [101, 102, 104] },
])(
  'restores the $dataset dataset on reset',
  async ({ dataset, count, pending }) => {
    vi.stubEnv('ORDERS_DATASET', dataset);
    DELETE();

    const url = 'http://localhost/api/orders';
    const orders = await GET(new Request(url)).json();
    const waiting = await GET(new Request(url + '?status=pending')).json();
    expect(orders).toHaveLength(count);
    if (!Array.isArray(waiting)) throw new Error('Expected an order list');
    expect(waiting.map((order: { id: number }) => order.id)).toEqual(pending);
  }
);
