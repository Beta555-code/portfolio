import { BrowserRouter, Route, Routes } from "react-router-dom";

import {
  About,
  Achievement,
  Contact,
  Education,
  Experience,
  Footer,
  Hero,
  Leadership,
  Navbar,
  Preloader,
  StarsCanvas,
  Works,
} from "./components";
import CadProjects from "./components/CadProjects";
import ElasticCursor from "./components/ElasticCursor";
import SkillKeyboard from "./components/SkillKeyboard";
import ReactBitsAudioProvider from "./reactbits/context/ReactBitsAudioProvider";
import ReactBitsCursorProvider from "./reactbits/context/ReactBitsCursorProvider";

const HomePage = () => (
  <div
    className="relative z-0 min-h-screen"
    style={{ backgroundColor: "#070b14" }}
  >
    <Navbar />
    <Hero />
    <StarsCanvas />
    <About />
    <SkillKeyboard />
    <Works />
    <Experience />
    <Education />
    <Leadership />
    <Achievement />
    <Contact />
    <Footer />
  </div>
);

const App = () => {
  return (
    <ReactBitsCursorProvider>
      <ReactBitsAudioProvider>
        <Preloader>
          <BrowserRouter>
            <ElasticCursor />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/cad-projects" element={<CadProjects />} />
            </Routes>
          </BrowserRouter>
        </Preloader>
      </ReactBitsAudioProvider>
    </ReactBitsCursorProvider>
  );
};

export default App;
