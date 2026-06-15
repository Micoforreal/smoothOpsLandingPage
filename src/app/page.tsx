import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LandingPage from "@/components/home/LandingPage";

export default function HomePage() {
  return (
    <div className="smooth-shell min-h-screen bg-[#030712] text-white">
      <Navbar />
      <LandingPage />
      <Footer />
    </div>
  );
}
