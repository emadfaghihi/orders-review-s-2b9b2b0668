export const statuses = ['pending', 'processing', 'cancelled'] as const;
export type Status = (typeof statuses)[number];

export const labels: Record<Status, string> = {
  pending: 'در انتظار',
  processing: 'در حال پردازش',
  cancelled: 'لغوشده',
};

export interface Order {
  id: number;
  customer: string;
  city: string;
  date: string;
  total: number;
  status: Status;
}

export const orderKeys = {
  list: (status?: Status) => ['orders', 'list', status ?? 'all'] as const,
  counts: ['orders', 'counts'] as const,
};

export async function getOrders(
  status?: Status,
  signal?: AbortSignal
): Promise<Order[]> {
  const url = status ? `/api/orders?status=${status}` : '/api/orders';
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('دریافت سفارش‌ها انجام نشد.');
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('پاسخ فهرست سفارش‌ها معتبر نیست.');
  return data;
}

export async function getCounts(signal?: AbortSignal) {
  const orders = await getOrders(undefined, signal);
  return {
    all: orders.length,
    pending: orders.filter((order) => order.status === 'pending').length,
    processing: orders.filter((order) => order.status === 'processing').length,
    cancelled: orders.filter((order) => order.status === 'cancelled').length,
  };
}

export async function startProcessing(ids: number[]) {
  const response = await fetch('/api/orders', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ids }),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const message =
      body && typeof body === 'object' && 'message' in body
        ? body.message
        : null;
    throw new Error(
      typeof message === 'string' ? message : 'تغییر وضعیت سفارش‌ها انجام نشد.'
    );
  }
}
