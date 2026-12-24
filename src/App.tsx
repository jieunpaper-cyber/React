import AiDigest from "./components/ai-digest/AiDigest";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import QuickMenu from "./components/quick-menu/QuickMenu";

function App() {
  return (
    <>
      <Header />
      <main className="pt-header">
        <Hero />
        <QuickMenu />
        <AiDigest />
      </main>
      <Footer />
    </>
  );
}

export default App;
