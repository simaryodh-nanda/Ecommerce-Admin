import { Shell } from "@/components/shell";

export function AdminPage({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <main className="flex flex-col gap-3 px-6 pb-[18px] pt-[26px]">{children}</main>
    </Shell>
  );
}
