import { AdminPage } from "@/components/admin-page";
import { ListPage } from "@/components/list-page";
import { shipping } from "@/lib/lists/shipping";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={shipping} tab={3} />
    </AdminPage>
  );
}
