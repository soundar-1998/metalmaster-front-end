import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./login/Login";
import Register from "./register/Register";
import Dashboard from "./dashboard/Dashboard";
import MetalList from "./metal/MetalList";
import Contact from "./contact/Contact";
import Home from "./home/Home";  // ✅ import Home page
import EditProfile from "./editProfile/EditProfiles";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer"
function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />          {/* ✅ default homepage */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/metals" element={<MetalList />} />
<Route path="/contact" element={<Contact />} />
<Route path="/edit-profile" element={<EditProfile />} />


      </Routes>
       <Footer></Footer>
 
    </Router>
  );
}

export default App;
