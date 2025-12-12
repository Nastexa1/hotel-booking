import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./page/header";
import Home from "./page/Home";
import About from "./page/About";
import Rooms from "./page/Rooms";
import Services from "./page/Services";
import Contact from "./page/Contact";
import Footer from "./page/Footer";


function App() {
  return (
    <>
    <Header/>
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/service" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/footer" element={<Footer />} />
      </Routes>
      </>
    
  );
}

export default App;
