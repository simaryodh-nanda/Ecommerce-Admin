import { AdminPage } from "@/components/admin-page";
import { ListPage } from "@/components/list-page";
import { payments } from "@/lib/lists/payments";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={payments} tab={4} />
    </AdminPage>
  );
}
