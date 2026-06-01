import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import HeroScrollDemo from "./components/HeroScrollDemo";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-base text-foreground font-sans relative">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <Services />
        <HeroScrollDemo />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

