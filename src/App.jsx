import { MotionConfig } from "framer-motion";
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

  Works,
} from "./components";
import CadProjects from "./components/CadProjects";

import SkillKeyboard from "./components/SkillKeyboard";
import ReactBitsAudioProvider from "./reactbits/context/ReactBitsAudioProvider";
import ReactBitsCursorProvider from "./reactbits/context/ReactBitsCursorProvider";

const HomePage = () => (
  <div
    className="relative z-0 min-h-screen"
    style={{ backgroundColor: "#171816" }}
  >
    <Navbar />
    <Hero />
    <Works />
    <About />
    <SkillKeyboard />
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
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/cad-projects" element={<CadProjects />} />
            </Routes>
          </BrowserRouter>
        </MotionConfig>
      </ReactBitsAudioProvider>
    </ReactBitsCursorProvider>
  );
};

export default App;
