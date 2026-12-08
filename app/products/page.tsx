import { AdminPage } from "@/components/admin-page";
import { ListPage } from "@/components/list-page";
import { products } from "@/lib/lists/products";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={products} />
    </AdminPage>
  );
}
