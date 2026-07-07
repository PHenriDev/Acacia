import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Acacia — Sistema para Psicólogos",
  description: "Gestão de pacientes, agenda e relatórios.",
  themeColor: "#3D2B1F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
