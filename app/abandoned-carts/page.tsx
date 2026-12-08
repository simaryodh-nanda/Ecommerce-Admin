import { AdminPage } from "@/components/admin-page";
import { ListPage } from "@/components/list-page";
import { shoppingCarts } from "@/lib/lists/shopping-carts";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={shoppingCarts} tab={2} />
    </AdminPage>
  );
}
