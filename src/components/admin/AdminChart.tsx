"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Order } from "@/types/order";

type Props = { orders: Order[] };

export function AdminChart({ orders }: Props) {
  const byMonth = orders.reduce<Record<string, number>>((acc, order) => {
    const month = new Date(order.createdAt).toLocaleString("en-US", {
      month: "short",
      year: "2-digit",
    });
    acc[month] = (acc[month] ?? 0) + order.total;
    return acc;
  }, {});

  const data = Object.entries(byMonth).map(([name, total]) => ({ name, total }));

  if (data.length === 0) {
    return (
      <div className="flex h-[200px] items-center justify-center text-muted-foreground">
        No order data yet.
      </div>
    );
  }

  return (
    <div className="h-[200px] min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="name" className="text-xs" />
          <YAxis className="text-xs" />
          <Tooltip
            formatter={(value: unknown) => [
              `$${Number(value).toFixed(2)}`,
              "Total",
            ]}
          />
          <Bar dataKey="total" fill="oklch(0.7 0.17 45)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
