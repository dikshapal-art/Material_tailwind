import Herosection from "./components/Herosection";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Clients from "./components/Clients";

const App  = () => {
  return(
    <>
      <Navbar />
      <Herosection/>
      <Skills/>
      <Projects />
      <Resume/>
      <Clients/>
    </>
  )
}

export default App;