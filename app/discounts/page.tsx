import { AdminPage } from "@/components/admin-page";
import { ListPage } from "@/components/list-page";
import { discountsCoupons } from "@/lib/lists/discounts-coupons";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={discountsCoupons} />
    </AdminPage>
  );
}
