import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar"; // Sesuaikan path jika berbeda

export const metadata: Metadata = {
  title: "Morals - Official Band Website",
  description: "Official profile and portfolio of Morals band.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-black text-white antialiased snap-y snap-mandatory">
        <Navbar />
        {/* Konten utama akan langsung menyesuaikan posisi di bawah navbar transparan */}
        <>{children}</>
      </body>
    </html>
  );
}