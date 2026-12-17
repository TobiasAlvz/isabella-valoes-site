import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import FloatingWhatsApp from "./components/layout/FloatingWhatsApp";
import Hero from "./components/home/Hero";
import About from "./components/home/About";
import Services from "./components/home/Services";
import Locations from "./components/home/Locations";
import Social from "./components/home/Social";
import Questions from "./components/home/Questions";
import AboutPage from "./pages/About";
import TeamPage from "./pages/Team";
import ServicesPage from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import ProcessPage, { AppointmentSteps } from "./pages/Process";
import BlogPage from "./pages/Blog";
import FAQPage from "./pages/FAQ";
import ContactPage from "./pages/Contact";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import ScrollReveal from "./components/layout/ScrollReveal";
import PageMetadata from "./components/layout/PageMetadata";

function Home() {
  return <><Hero /><Services /><About /><section className="iv-section iv-appointment-section"><div className="iv-container"><div className="iv-home-section-heading"><h2 className="iv-section-title">Seu atendimento, passo a passo.</h2></div><AppointmentSteps /></div></section><Questions /><Locations /><Social /></>;
}

export default function App() {
  return <>
    <PageMetadata />
    <ScrollReveal />
    <Header />
    <main id="conteudo-principal" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/escritorio" element={<AboutPage />} />
        <Route path="/equipe" element={<TeamPage />} />
        <Route path="/atuacao" element={<ServicesPage />} />
        <Route path="/atuacao/:slug" element={<ServiceDetail />} />
        <Route path="/como-funciona" element={<ProcessPage />} />
        <Route path="/conteudos" element={<BlogPage />} />
        <Route path="/duvidas-frequentes" element={<FAQPage />} />
        <Route path="/contato" element={<ContactPage />} />
        <Route path="/politica-de-privacidade" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </>;
}
