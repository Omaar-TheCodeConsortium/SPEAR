import type { Metadata } from "next";
import LoginView from "@/components/login/LoginView";

export const metadata: Metadata = {
  title: "Client login",
  description: "Client login for SPEAR OS opens when it launches, planned for February 2027.",
  alternates: { canonical: "/login/" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return <LoginView />;
}
