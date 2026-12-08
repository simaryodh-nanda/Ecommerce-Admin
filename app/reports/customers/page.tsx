import { AdminPage } from "@/components/admin-page";
import { ReportsView } from "@/components/reports-view";

export default function Page() {

  return (
    <AdminPage>
      <ReportsView tab="customers" />
    </AdminPage>
  );
}
