import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { LoginModal } from "@/components/auth/LoginModal";
import { ToastProvider } from "@/components/Toast";

export const metadata: Metadata = {
  title: "Punto Wedding — bağımsız gelinlik atölyesi",
  description:
    "Punto Wedding · doğal kumaşlar, el işi danteller, geleneksel kalıplar. Lara, Antalya · ölçüye özel.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        <AuthProvider>
          <ToastProvider>
            {children}
            <LoginModal />
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
