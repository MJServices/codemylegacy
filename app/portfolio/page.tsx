import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import FlowArtDefaultDemo from "@/components/story-scroll-demo";

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-base text-foreground font-sans relative">
      <Navbar />
      <main className="flex-1 flex flex-col pt-24">
        <FlowArtDefaultDemo />
      </main>
      <Footer />
    </div>
  );
}
