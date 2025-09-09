import React from "react";
import "./ProfileHeader.css";

import avatar from "../assets/ME.jpg";
import cover from "../assets/coverphoto.jpg";

export default function ProfileHeader() {
  return (
   <div className="profile-header">

      <div
        className="cover"
        style={{ backgroundImage: `url(${cover})` }}
      ></div>
      <div className="profile-card">
        <img className="pfpicture" src={avatar} alt="profile" />
        <div className="details">
          <h2>Roque Kim</h2>
        <div class="stats">
  <h3>194</h3>
  <h4>friends</h4>
</div>
          <div className="button-group">
            <button className="btn btn-primary">Add to Story</button>

            <button className="btn btn-secondary">
              Edit Profile
            </button>
            <button className="btn btn-secondary dots">
              &#8230;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
