import { NextResponse } from 'next/server';
import { statuses, type Order, type Status } from '@orders/data-access';

const reviewOrders: Order[] = [
  {
    id: 101,
    customer: 'سارا کریمی',
    city: 'تهران',
    date: '۵ دی، ۱۰:۴۵',
    total: 1850000,
    status: 'pending',
  },
  {
    id: 102,
    customer: 'امیر شریفی',
    city: 'شیراز',
    date: '۵ دی، ۱۰:۲۱',
    total: 950000,
    status: 'pending',
  },
  {
    id: 103,
    customer: 'مریم انصاری',
    city: 'رشت',
    date: '۵ دی، ۰۹:۵۰',
    total: 2480000,
    status: 'processing',
  },
  {
    id: 104,
    customer: 'رضا نادری',
    city: 'اصفهان',
    date: '۵ دی، ۰۹:۱۲',
    total: 620000,
    status: 'pending',
  },
  {
    id: 105,
    customer: 'الهام امینی',
    city: 'تهران',
    date: '۴ دی، ۱۷:۴۰',
    total: 1200000,
    status: 'cancelled',
  },
  {
    id: 106,
    customer: 'علی مرادی',
    city: 'تبریز',
    date: '۴ دی، ۱۵:۳۵',
    total: 710000,
    status: 'processing',
  },
  {
    id: 107,
    customer: 'نرگس صادقی',
    city: 'شیراز',
    date: '۴ دی، ۱۲:۰۵',
    total: 3200000,
    status: 'processing',
  },
];

function loadInitialOrders() {
  const dataset = process.env.ORDERS_DATASET ?? 'preview';
  if (dataset === 'review') return reviewOrders;
  if (dataset === 'preview')
    return reviewOrders.filter(({ id }) => [101, 103, 105].includes(id));
  throw new Error('Invalid ORDERS_DATASET. See docs/local-development.md.');
}

let orders = loadInitialOrders();

export function GET(request: Request) {
  const status = new URL(request.url).searchParams.get('status');
  if (status && !statuses.includes(status as Status)) {
    return NextResponse.json(
      { message: 'وضعیت نامعتبر است.' },
      { status: 400 }
    );
  }
  return NextResponse.json(
    status ? orders.filter((order) => order.status === status) : orders
  );
}

export function DELETE() {
  orders = loadInitialOrders();
  return new Response(null, { status: 204 });
}

export async function PATCH(request: Request) {
  const body = await request.json().catch(() => null);
  const ids =
    body && typeof body === 'object' && 'ids' in body ? body.ids : null;
  if (!Array.isArray(ids) || !ids.length || !ids.every(Number.isSafeInteger)) {
    return NextResponse.json(
      { message: 'شناسه‌های سفارش معتبر نیستند.' },
      { status: 400 }
    );
  }

  const selected = new Set<number>(ids);
  const pending = orders.filter(
    (order) => selected.has(order.id) && order.status === 'pending'
  );
  if (pending.length !== selected.size) {
    return NextResponse.json(
      { message: 'حداقل یک سفارش دیگر در انتظار نیست. هیچ سفارشی تغییر نکرد.' },
      { status: 409 }
    );
  }

  orders = orders.map((order) =>
    selected.has(order.id) ? { ...order, status: 'processing' } : order
  );
  return new Response(null, { status: 204 });
}
