'use client';

import { useState } from 'react';
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  type Order,
  getCounts,
  getOrders,
  labels,
  orderKeys,
  startProcessing,
  type Status,
} from '@orders/data-access';
import { StatusLabel } from '@orders/ui';
import { OrderFilters } from './order-filters';
import { useOrderStore } from './order-store';

const format = new Intl.NumberFormat('fa-IR');

function Orders() {
  const [status, setStatus] = useState<Status>();
  const { selectedIds, clearSelection } = useOrderStore();
  const client = useQueryClient();
  const counts = useQuery({
    queryKey: orderKeys.counts,
    queryFn: ({ signal }) => getCounts(signal),
    staleTime: Infinity,
  });
  const list = useQuery({
    queryKey: orderKeys.list(status),
    queryFn: ({ signal }) => getOrders(status, signal),
  });
  const processing = useMutation({
    mutationFn: startProcessing,
    onSuccess: async () => {
      clearSelection();
      await client.invalidateQueries({ queryKey: ['orders', 'list'] });
    },
  });

  function changeFilter(next?: Status) {
    if (next === status) return;
    clearSelection();
    setStatus(next);
  }

  if (counts.isPending) return <p role="status">در حال دریافت سفارش‌ها…</p>;
  if (counts.isError)
    return (
      <button onClick={() => counts.refetch()}>
        دریافت دوبارهٔ شمارنده‌ها
      </button>
    );

  return (
    <>
      <div className="toolbar">
        <OrderFilters
          value={status}
          counts={counts.data}
          onChange={changeFilter}
        />
        <button
          disabled={!selectedIds.length || processing.isPending}
          onClick={() => processing.mutate(selectedIds)}
        >
          {processing.isPending ? 'در حال ثبت…' : 'شروع پردازش'}
          {selectedIds.length > 0 && ` (${format.format(selectedIds.length)})`}
        </button>
      </div>
      {processing.isError && <p role="alert">{processing.error.message}</p>}
      {processing.isSuccess && <p role="status">وضعیت سفارش‌ها تغییر کرد.</p>}
      {list.isPending && <p role="status">در حال دریافت سفارش‌ها…</p>}
      {list.isError && (
        <button onClick={() => list.refetch()}>دریافت دوبارهٔ سفارش‌ها</button>
      )}
      {list.data && (
        <OrderTable orders={list.data} busy={processing.isPending} />
      )}
    </>
  );
}

function OrderTable({ orders, busy }: { orders: Order[]; busy: boolean }) {
  const { toggle, selectedIds } = useOrderStore();
  return (
    <div className="table-wrap">
      <table aria-label="سفارش‌ها">
        <thead>
          <tr>
            <th>انتخاب</th>
            <th>شماره</th>
            <th>مشتری</th>
            <th>شهر</th>
            <th>زمان ثبت</th>
            <th>مبلغ (تومان)</th>
            <th>وضعیت</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>
                <input
                  type="checkbox"
                  aria-label={`انتخاب سفارش ${format.format(order.id)}`}
                  checked={selectedIds.includes(order.id)}
                  disabled={order.status !== 'pending' || busy}
                  onChange={() => toggle(order.id)}
                />
              </td>
              <td className="number">{format.format(order.id)}</td>
              <td className="customer">{order.customer}</td>
              <td className="city">{order.city}</td>
              <td className="time">{order.date}</td>
              <td className="total">{format.format(order.total)}</td>
              <td className="status">
                <StatusLabel tone={order.status}>
                  {labels[order.status]}
                </StatusLabel>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {orders.length === 0 && (
        <p className="empty">سفارشی در این وضعیت نیست.</p>
      )}
    </div>
  );
}

export default function Page() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <main>
        <h1>سفارش‌ها</h1>
        <Orders />
      </main>
    </QueryClientProvider>
  );
}
