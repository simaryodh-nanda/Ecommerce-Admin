import { AdminPage } from "@/components/admin-page";
import { NoticePage } from "@/components/notice-page";

export default function Page() {

  return (
    <AdminPage>
      <NoticePage 
        title="Marketing campaigns" body="Email and social campaigns aren’t part of this prototype. Related pages that work today:" 
        links={[{"t":"Abandoned carts","href":"/abandoned-carts"},{"t":"Customer reports","href":"/reports/customers"}]} 
      />
    </AdminPage>
  );
}
