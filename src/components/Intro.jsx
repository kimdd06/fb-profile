import React from "react";
import "./intro.css";
import { FaInstagram } from "react-icons/fa";

export default function Intro() {
  return (
  <div className="profile-whole">
    <div className="profile-details">
      <h3 className="details-title">Details</h3>

      <div className="detail-item">
       <span className="icon"><FaInstagram /></span>
        <span>kimm_ddddd • 188 followers</span>
      </div>

      <div className="detail-item">
        <span className="icon">🎓</span>
        <span>Studied at WMSU Pagadian</span>
      </div>

      <div className="detail-item">
        <span className="icon">📍</span>
        <span>From Pagadian</span>
      </div>

      <div className="detail-item">
        <span className="icon">⋯</span>
        <span>See About Your Info</span>
      </div>

      <button className="edit-public">Edit public details</button>
    </div>
    </div>
  );
}
