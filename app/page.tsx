import { Shell } from "@/components/shell";
import { KpiCards } from "@/components/kpi-cards";
import { SalesChart } from "@/components/sales-chart";
import { BestSellers, LowStock, OrderStatus, RecentOrders, RevenueOverview } from "@/components/panels";

export default function Dashboard() {
  return (
    <Shell>
        <main className="mx-auto flex max-w-[1400px] flex-col gap-5 p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="m-0 text-[22px] font-bold text-tx1">Good morning, Kiara</h1>
              <p className="m-0 mt-1 text-tx2">Sunday, 1 November 2026 · 2 orders waiting and 21 sizes running low.</p>
            </div>
            <div className="flex gap-3">
              <select className="h-10 rounded-lg border border-bd bg-white px-3" defaultValue="30">
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
              </select>
              <button className="h-10 rounded-lg border border-bd bg-white px-4 font-medium text-tx1">Full analytics</button>
            </div>
          </div>
          <KpiCards />
          <SalesChart />
          <div className="grid gap-5 xl:grid-cols-2">
            <RevenueOverview />
            <RecentOrders />
          </div>
          <OrderStatus />
          <div className="grid gap-5 lg:grid-cols-2">
            <BestSellers />
            <LowStock />
          </div>
        </main>
    </Shell>
  );
}
