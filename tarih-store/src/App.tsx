import { Suns } from "./components/Suns/Suns";
import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { About } from "./components/About/About";
import { Products } from "./components/Products/Products";
import { Lookbook } from "./components/Lookbook/Lookbook";
import { Philosophy } from "./components/Philosophy/Philosophy";
import { Production } from "./components/Production/Production";
import { InstagramCTA } from "./components/InstagramCTA/InstagramCTA";
import { YouTube } from "./components/YouTube/YouTube";
import { Contact } from "./components/Contact/Contact";
import { Footer } from "./components/Footer/Footer";

export function App() {
  return (
    <>
      <Suns />
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Lookbook />
        <Philosophy />
        <Production />
        <InstagramCTA />
        <YouTube />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
