import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LogoSystem from "@/components/LogoSystem";
import Typography from "@/components/Typography";
import Colors from "@/components/Colors";
import Gradients from "@/components/Gradients";
import ArtDirection from "@/components/ArtDirection";
import { SocialPresence, WebHero } from "@/components/Digital";
import Print from "@/components/Print";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogoSystem />
        <Typography />
        <Colors />
        <Gradients />
        <ArtDirection />
        <SocialPresence />
        <Print />
        <WebHero />
      </main>
      <Footer />
    </>
  );
}
