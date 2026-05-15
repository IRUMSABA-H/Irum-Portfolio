import { Routes, Route } from "react-router-dom";
import Projectone from "./components/projectone";
import Headerr from "./components/header";
import Home from "./components/home";
import About from "./components/about";
import Project from "./components/Portfolio";
import Contact from "./components/contact";
import Projecttwo from "./components/projecttwo";
import Projectthree from "./components/projectthree";
import Projectfour from "./components/projectfour";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="bg-black text-white min-h-screen overflow-x-hidden">
            <Headerr />
            <Home />
            <About />
            <Project />
            <Contact />
          </div>
        }
      />
      <Route path="/projectone" element={<Projectone />} />
      <Route path="/projecttwo" element={<Projecttwo />} />
      <Route path="/projectthree" element={<Projectthree />} />
      <Route path="/projectfour" element={<Projectfour />} />
    </Routes>
  );
}
export default App;
