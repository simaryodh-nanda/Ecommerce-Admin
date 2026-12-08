import { AdminPage } from "@/components/admin-page";
import { RolePermissions } from "@/components/role-permissions";
import { ListPage } from "@/components/list-page";
import { staffRoles } from "@/lib/lists/staff-roles";

export default function Page() {

  return (
    <AdminPage>
      <ListPage spec={staffRoles} />
      <RolePermissions />
    </AdminPage>
  );
}
