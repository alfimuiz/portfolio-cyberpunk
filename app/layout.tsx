import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Portofolio — ALFI MUIZ",
    template: "%s | Portofolio ALFI MUIZ",
  },
  description:
    "Web portofolio akademik ALFI MUIZ, mahasiswa semester 7 Program Studi Informatika, Fakultas Sains dan Teknologi, UIN Sultan Maulana Hasanuddin Banten.",
  openGraph: {
    title: "Portofolio — ALFI MUIZ",
    description:
      "Web portofolio akademik ALFI MUIZ, mahasiswa semester 7 Program Studi Informatika, Fakultas Sains dan Teknologi, UIN Sultan Maulana Hasanuddin Banten.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
