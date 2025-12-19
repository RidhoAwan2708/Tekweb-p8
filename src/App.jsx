import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home.jsx";
import Projects from "./Pages/Projects.jsx";
import Contact from "./Pages/Contact.jsx";
import Navbar from "./Components/Navbar.jsx";

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-50">
        {/* Navbar tetap full */}
        <Navbar />

        {/* Konten diperkecil & di tengah */}
        <main className="max-w-4xl mx-auto px-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}
