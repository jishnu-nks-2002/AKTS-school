import AboutSection from "@/componant/AboutSection";
import Banner from "@/componant/Banner";
import HighlightsSection from "@/componant/HighlightsSection";
import Navbar from "@/componant/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <AboutSection/>
      <HighlightsSection/>

    </div>
  );
}
