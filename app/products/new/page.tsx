import { Suspense } from "react";
import { AdminPage } from "@/components/admin-page";
import { ProductForm } from "@/components/product-form";

export default function Page() {

  return (
    <AdminPage>
      <Suspense>
        <ProductForm />
      </Suspense>
    </AdminPage>
  );
}
