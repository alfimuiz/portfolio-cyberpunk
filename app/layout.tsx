import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Portofolio — Alfi",
    template: "%s | Portofolio Alfi",
  },
  description:
    "Web portofolio mahasiswa Informatika, Fakultas Sains, UIN Sultan Maulana Hasanuddin Banten.",
  openGraph: {
    title: "Portofolio — Alfi",
    description:
      "Web portofolio mahasiswa Informatika, Fakultas Sains, UIN Sultan Maulana Hasanuddin Banten.",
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
