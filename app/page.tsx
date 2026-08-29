import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PhoneMockup from "./components/PhoneMockup";
import HowItWorks from "./components/HowItWorks";
import InteractiveDemo from "./components/InteractiveDemo";
import SafetyFeatures from "./components/SafetyFeatures";
import EscrowDiagram from "./components/EscrowDiagram";
import AnimatedStats from "./components/AnimatedStats";
import TrustBanner from "./components/TrustBanner";
import UseCases from "./components/UseCases";
import Comparison from "./components/Comparison";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A1628]">
      <Navbar />
      <Hero />
      <AnimatedStats />
      <PhoneMockup />
      <HowItWorks />
      <InteractiveDemo />
      <SafetyFeatures />
      <EscrowDiagram />
      <TrustBanner />
      <UseCases />
      <Comparison />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
