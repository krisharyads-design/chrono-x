import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHRONO X | Luxury 3D Product Experience",
  description: "Experience the precision, luxury, and heritage of CHRONO X. A cinematic interactive watch showcase crafted with aerospace titanium and Swiss calibre automatic movements.",
  openGraph: {
    title: "CHRONO X | Luxury 3D Product Experience",
    description: "A cinematic interactive luxury watch showcase.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased selection:bg-gold selection:text-black">
        {children}
      </body>
    </html>
  );
}
