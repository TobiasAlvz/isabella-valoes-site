import { Routes, Route } from "react-router-dom";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import Hero from "./components/home/Hero";
import About from "./components/home/About";
import Services from "./components/home/Services";
import Process from "./components/home/Process";
import Authority from "./components/home/Authority";
import Articles from "./components/home/Articles";
import ContactCTA from "./components/home/ContactCTA";

import AboutPage from "./pages/About";
import TeamPage from "./pages/Team";
import ServicesPage from "./pages/Services";
import ProcessPage from "./pages/Process";
import BlogPage from "./pages/Blog";
import FAQPage from "./pages/FAQ";
import ContactPage from "./pages/Contact";

function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Authority />
        <Articles />
        <ContactCTA />
      </main>

      <Footer />
    </>
  );
}

function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>{children}</main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/escritorio"
        element={
          <PageLayout>
            <AboutPage />
          </PageLayout>
        }
      />

      <Route
        path="/equipe"
        element={
          <PageLayout>
            <TeamPage />
          </PageLayout>
        }
      />

      <Route
        path="/atuacao"
        element={
          <PageLayout>
            <ServicesPage />
          </PageLayout>
        }
      />

      <Route
        path="/como-funciona"
        element={
          <PageLayout>
            <ProcessPage />
          </PageLayout>
        }
      />

      <Route
        path="/conteudos"
        element={
          <PageLayout>
            <BlogPage />
          </PageLayout>
        }
      />

      <Route
        path="/duvidas-frequentes"
        element={
          <PageLayout>
            <FAQPage />
          </PageLayout>
        }
      />

      <Route
        path="/contato"
        element={
          <PageLayout>
            <ContactPage />
          </PageLayout>
        }
      />
    </Routes>
  );
}

export default App;