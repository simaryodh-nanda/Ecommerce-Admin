import { AdminPage } from "@/components/admin-page";
import { ListPage } from "@/components/list-page";
import { invoices } from "@/lib/lists/invoices";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={invoices} />
    </AdminPage>
  );
}
