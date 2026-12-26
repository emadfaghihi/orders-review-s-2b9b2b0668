'use client';

import { useState } from 'react';
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query';
import { getOrders, labels, orderKeys, type Order } from '@orders/data-access';
import { StatusLabel } from '@orders/ui';

const format = new Intl.NumberFormat('fa-IR');

function Orders() {
  const list = useQuery({
    queryKey: orderKeys.list(),
    queryFn: ({ signal }) => getOrders(undefined, signal),
  });

  if (list.isPending) return <p role="status">در حال دریافت سفارش‌ها…</p>;
  if (list.isError)
    return (
      <button onClick={() => list.refetch()}>دریافت دوبارهٔ سفارش‌ها</button>
    );

  return <OrderTable orders={list.data} />;
}

function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <div className="table-wrap">
      <table aria-label="سفارش‌ها">
        <thead>
          <tr>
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
