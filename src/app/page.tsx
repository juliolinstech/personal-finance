import { TopNavigation } from "@/components/TopNavigation";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <TopNavigation />
      <section className="flex-1 flex items-center justify-center">
        Coming soon... 🔜
      </section>
      <Footer />
    </main>
  );
}
