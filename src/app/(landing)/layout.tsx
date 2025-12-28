import { Footer } from "@/components/Footer";
import { TopNavigation } from "@/components/TopNavigation";
import { ReactNode } from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <main className="min-h-screen flex flex-col">
      <TopNavigation />
      {children}
      <Footer />
    </main>
  );
}
