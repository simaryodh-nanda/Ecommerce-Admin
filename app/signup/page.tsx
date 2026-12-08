import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/auth-layout";
import { MobileFlow } from "@/components/auth/mobile-flow";

export const metadata: Metadata = { title: "Create account — Fallen Saints" };

export default function SignupPage() {

  return (
    <AuthLayout>
      <MobileFlow mode="signup" />
    </AuthLayout>
  );
}
