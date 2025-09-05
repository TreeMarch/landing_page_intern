import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Reputation from "./components/Reputation";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import Contact from "./components/ContactUs";
import Consultation from "./components/Consultation";

function App() {
  return (
    <>
      <div className="font-sans">
        <Header />
        <Hero />
        <Reputation />
        <AboutUs />
        <Services />
        <Contact />
        <Consultation />
        <Footer />
      </div>
    </>
  );
}

export default App;
