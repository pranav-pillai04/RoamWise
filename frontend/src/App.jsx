import TripPlanner from "./components/TripPlanner";
import Destinations from "./components/Destinations";
import Footer from "./components/Footer";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TripPlanner />
      <Destinations />
      <Features />
      <HowItWorks />
      <Footer />
    </main>
  );
}
