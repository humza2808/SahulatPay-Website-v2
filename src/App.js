import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './App.css';
import LandingPage from '../src/LandingPage/LandingPage'; // Agar aapne file components folder mein rakhi hai
import About from "../src/About/About";
import Cookies from "../src/Cookies/Cookies";
import Legal from "../src/LegalTermsUse/Legal";
import ContactUs from "../src/ContactUS/ContactUs";
// import Scroller from "../src/LandingPage/Feature";
import Careers from "../src/Careers/Careers";
import ComplainDispute from "../src/ComplainDispute/ComplainDispute";




function App() {


  
  return (
    <div className="App">
      {/* Kyunki Navbar ab Hero ke andar hi hai, isliye alag se Navbar import karne ki zaroorat nahi */}
      {/* <LandingPage /> */}
<Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/LandingPage" element={<LandingPage />} />
        <Route path="/ContactUs" element={<ContactUs/>} />
        <Route path="/Careers" element={<Careers/>} />
        <Route path="/complaindispute" element={<ComplainDispute />} />
      </Routes>
    </Router>


    </div>
  );
}

export default App;