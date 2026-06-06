import Image from "next/image";
import Header from "../Components/Header";
import HeroSec from "../Components/HeroSec";
import TrustedSec from "../Components/TrustedSec";
import HowItWork from "../Components/HowItWork";
import FeaturesSec from "../Components/FeaturesSec";
import CountrySec from "../Components/CountrySec";
import Stats from "../Components/Stats";
import CTA from "../Components/CTA";
import Footer from "../Components/Footer";

export default function Home() {
  return (
    <>
      
      <div className="flex flex-col">
        <Header />
        <HeroSec />
        <TrustedSec />
        <HowItWork />
        <FeaturesSec />
        <CountrySec />
        <Stats />
        <CTA />
        <Footer />
      </div>
    </>
  );
}
