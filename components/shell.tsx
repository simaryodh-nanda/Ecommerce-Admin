"use client";
import { useState } from "react";
import { Backdrop } from "@/components/backdrop";
import { Lamp } from "@/components/lamp";
import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { EventModal } from "@/components/event-modal";
import { Overlays } from "@/components/overlays";
import { QuickCreate } from "@/components/quick-create";
import { ListDialogs } from "@/components/list-dialogs";
import { BrandProvider } from "@/lib/brand";

export function Shell({ children }: { children: React.ReactNode }) {
  const [pinned, setPinned] = useState(false);
  return (
    <BrandProvider>
      <Backdrop />
      <Lamp />
      <Sidebar pinned={pinned} />
      <div
        className={`relative z-[1] min-h-[calc(100vh/var(--z))] transition-[margin] duration-[380ms] ease-[cubic-bezier(.3,1.2,.4,1)] ${
          pinned ? "lg:ml-[calc(256px+var(--sbo)*2)]" : "lg:ml-[calc(76px+var(--sbo)*2)]"
        }`}
      >
        <Topbar pinned={pinned} onToggle={() => setPinned((p) => !p)} />
        {children}
      </div>
      <EventModal />
      <QuickCreate />
      <ListDialogs />
      <Overlays />
    </BrandProvider>
  );
}
