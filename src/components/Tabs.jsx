import React, { useState } from "react";
import "./Tabs.css";

export default function Tabs() {
  const [active, setActive] = useState("Posts");

  return (
    <div className="profile-tabs">
      <button
        className={`tab ${active === "Posts" ? "active" : ""}`}
        onClick={() => setActive("Posts")}
      >
        Posts
      </button>
      <button
        className={`tab ${active === "Photos" ? "active" : ""}`}
        onClick={() => setActive("Photos")}
      >
        Photos
      </button>
      <button
        className={`tab ${active === "Reels" ? "active" : ""}`}
        onClick={() => setActive("Reels")}
      >
        Reels
      </button>
    </div>
  );
}

