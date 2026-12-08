import { AdminPage } from "@/components/admin-page";
import { ListPage } from "@/components/list-page";
import { orders } from "@/lib/lists/orders";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={orders} />
    </AdminPage>
  );
}
