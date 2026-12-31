import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Skyline from "@/components/sections/Skyline";
import DeepResearch from "@/components/sections/DeepResearch";
import MarketBanner from "@/components/sections/MarketBanner";
import FindProperty from "@/components/sections/FindProperty";
import Roles from "@/components/sections/Roles";
import Footer from "@/components/sections/Footer";

// Section order follows docs/figma/board-flow.png
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Skyline />
      <DeepResearch />
      <MarketBanner />
      <FindProperty />
      <Roles />
      <Footer />
    </main>
  );
}
