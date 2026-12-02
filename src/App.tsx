import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { About } from './components/sections/About';
import { CallToAction } from './components/sections/CallToAction';
import { Goals } from './components/sections/Goals';
import { Hero } from './components/sections/Hero';
import { Method } from './components/sections/Method';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Method />
        <Goals />
        <CallToAction />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
