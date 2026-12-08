import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { UsersManager } from "@/components/users/users-manager";

export const metadata: Metadata = { title: "Users — Fallen Saints Admin" };

export default function UsersPage() {

  return (
    <Shell>
      <main className="mx-auto max-w-[1400px] p-6">
        <UsersManager />
      </main>
    </Shell>
  );
}
