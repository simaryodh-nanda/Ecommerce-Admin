import { Suspense } from "react";
import { AdminPage } from "@/components/admin-page";
import { OrderDetail } from "@/components/detail-pages";

type Param = { params: Promise<{ id: string }> };

// Dynamic route: the shell reads the URL (usePathname), so it must stream inside Suspense.
async function Body({ params }: Param) {
  const { id } = await params;

  return (
    <AdminPage>
      <OrderDetail id={decodeURIComponent(id)} />
    </AdminPage>
  );
}

export default function Page({ params }: Param) {

  return (
    <Suspense>
      <Body params={params} />
    </Suspense>
  );
}
