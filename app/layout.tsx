import type { Metadata } from "next";
import "./globals.css";

const siteUrl = new URL("https://franafonpersonal.com.br/lipedema/");
const title = "Lipedema na Musculação | Pedro Franafon";
const description = "Um guia simples para entender como adaptar o treino quando existe lipedema.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    images: [
      {
        url: new URL("og.png", siteUrl).toString(),
        width: 1792,
        height: 896,
        alt: "Lipedema na Musculação por Pedro Franafon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [new URL("og.png", siteUrl).toString()],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
