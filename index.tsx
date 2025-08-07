import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Operations from "../components/Operations";
import Team from "../components/Team";
import Intel from "../components/Intel";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <Header />
      <Hero />
      <About />
      <Operations />
      <Team />
      <Intel />
      <Contact />
    </div>
  );
}