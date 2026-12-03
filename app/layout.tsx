import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Axon — Estrutura de crescimento empresarial",
  description:
    "Estratégia, marketing, tecnologia e operação conectados para construir crescimento empresarial.",
  applicationName: "Axon Experience",
  openGraph: {
    title: "Axon — Crescimento é uma estrutura",
    description:
      "Conheça uma nova perspectiva sobre estratégia, marketing, tecnologia e operação.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#f1f2ed",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}