import { AdminPage } from "@/components/admin-page";
import { ListPage } from "@/components/list-page";
import { customers } from "@/lib/lists/customers";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={customers} />
    </AdminPage>
  );
}
