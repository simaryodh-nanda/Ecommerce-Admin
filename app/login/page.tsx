import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/auth-layout";
import { MobileFlow } from "@/components/auth/mobile-flow";

export const metadata: Metadata = { title: "Sign in — Fallen Saints" };

export default function LoginPage() {

  return (
    <AuthLayout>
      <MobileFlow mode="login" />
    </AuthLayout>
  );
}
