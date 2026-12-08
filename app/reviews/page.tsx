import { AdminPage } from "@/components/admin-page";
import { NoticePage } from "@/components/notice-page";

export default function Page() {

  return (
    <AdminPage>
      <NoticePage 
        title="Reviews" body="Product reviews aren’t part of this prototype. Related pages that work today:" 
        links={[{"t":"Products","href":"/products"},{"t":"Customers","href":"/customers"}]} 
      />
    </AdminPage>
  );
}
