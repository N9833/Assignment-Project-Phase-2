import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Gallery from "./pages/Gallery.jsx";
import Destinations from "./pages/Destinations.jsx";
import Jobs from "./pages/Jobs.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <div>
      <header className="header">
        <h1>Travel Agency</h1>
        <p>Your gateway to unforgettable journeys</p>
      </header>

      <nav className="nav">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/about" className="nav-link">
          About
        </Link>
        <Link to="/gallery" className="nav-link">
          Gallery
        </Link>
        <Link to="/destinations" className="nav-link">
          Destinations
        </Link>
        <Link to="/jobs" className="nav-link">
          Jobs
        </Link>
        <Link to="/contact" className="nav-link">
          Contact
        </Link>
      </nav>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Nirmal Pal .</p>
      </footer>
    </div>
  );
}

export default App;
