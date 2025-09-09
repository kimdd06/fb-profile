import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
   
      <span className="icon left-icon">&#10094;</span> 

     
      <div className="navbar-center">
        <span className="username">Roque Kim</span>
        <span className="icon down-icon">&#9662;</span>
      </div>

     
      <span className="icon right-icon">&#128269;</span>
    </div>
  );
}
