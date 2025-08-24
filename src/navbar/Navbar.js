import React from "react";
import { useNavigate,Link } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  const Navigate=useNavigate();
  const Login=()=>
  {
    Navigate('/login');
  }
  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="logo">
      <img src='/Images/topimage.jpeg' width='10%' height='10%' alt=''></img>
      <h1>MetalsMaster</h1>
      </div>
      <div className="nav">
        <button className="navbar-toggler" type="button" data-bs-target="#navbarNav" data-bs-toggle="collapse"> 
          <span class="navbar-toggler-icon text-white"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
          <Link to= "/">Home</Link>
                 <p></p>
                 <Link to="/login">Login</Link>
                 <Link to="/register">Register</Link>
                 <Link to="/dashboard">dashBoard</Link>
<Link to="/Metals">Metals</Link>
<Link to="/Contact">Contact</Link>


              </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
