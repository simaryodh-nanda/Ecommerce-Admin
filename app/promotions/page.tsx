import { AdminPage } from "@/components/admin-page";
import { NoticePage } from "@/components/notice-page";

export default function Page() {

  return (
    <AdminPage>
      <NoticePage 
        title="Promotions" 
        body="Promotions aren’t part of this prototype yet. Coupons cover most sales today. Related pages that work today:" 
        links={[{"t":"Discounts & coupons","href":"/discounts"},{"t":"Calendar","href":"/calendar"}]}
      />
    </AdminPage>
  );
}
