import { AdminPage } from "@/components/admin-page";
import { StockHistory } from "@/components/stock-history";
import { ListPage } from "@/components/list-page";
import { inventory } from "@/lib/lists/inventory";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={inventory} />
      <StockHistory />
    </AdminPage>
  );
}
