import { AdminPage } from "@/components/admin-page";
import { ListPage } from "@/components/list-page";
import { categories } from "@/lib/lists/categories";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={categories} />
    </AdminPage>
  );
}
