import { AdminPage } from "@/components/admin-page";
import { NoticePage } from "@/components/notice-page";

export default function Page() {

  return (
    <AdminPage>
      <NoticePage 
        title="Help & support" body="Help & support isn’t part of this prototype. Related pages that work today:" links={[{"t":"Store settings","href":"/settings"},{"t":"Staff & roles","href":"/staff"}]} />
    </AdminPage>
  );
}
