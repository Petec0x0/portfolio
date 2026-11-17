import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Writing from "./components/Writing";
import { Experience, EarlierWork } from "./components/Experience";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Writing />
        <Experience />
        <EarlierWork />
        <Contact />
      </main>
    </>
  );
}
