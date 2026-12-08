import { Suspense } from "react";
import { AdminPage } from "@/components/admin-page";
import { CustomerDetail } from "@/components/detail-pages";

type P = { params: Promise<{ id: string }> };

// Dynamic route: the shell reads the URL (usePathname), so it must stream inside Suspense.
async function Body({ params }: P) {
  const { id } = await params;
  return (<AdminPage><CustomerDetail id={Number(id)} /></AdminPage>);
}

export default function Page({ params }: P) {
  return (<Suspense><Body params={params} /></Suspense>);
}
