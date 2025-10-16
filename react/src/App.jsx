import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Courses from "./components/Courses";
import Contact from "./components/Contact";

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center" }}>
        {/* Navigation Links */}
        <nav style={{ background: "#f0f0f0", padding: "10px" }}>
          <Link to="/" style={{ margin: "10px" }}>Home</Link>
          <Link to="/courses" style={{ margin: "10px" }}>Courses</Link>
          <Link to="/contact" style={{ margin: "10px" }}>Contact</Link>
        </nav>

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
