import { NavbarComponent } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { DestacadosSection } from "../components/DestacadosSection";
import { NoticiasSection } from "../components/NoticiasSection";
import Footer from "../components/Footer";

export function Inicio() {
  return (
    <>
      <NavbarComponent />
      <HeroSection />
      <DestacadosSection />
      <NoticiasSection />
      <Footer />
    </>
  );
}

export default Inicio;
