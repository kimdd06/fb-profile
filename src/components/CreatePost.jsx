import React, { useState } from "react";
import { FaRegImage, FaVideo, FaBroadcastTower, FaEdit } from "react-icons/fa";
import "./CreatePost.css";

import avatar from "../assets/ME.jpg";

export default function CreatePost() {
  const [text, setText] = useState("");

  return (
    <div className="create-post-container">
    
      <div className="create-post-header">
        <h3>Posts</h3>
        <span className="create-post-filters">Filters</span>
      </div>

    
      <div className="post-input">
        <img src={avatar} alt="avatar" className="kimgago" />
        <input
          type="text"
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <FaRegImage className="photo-icon" />
      </div>

    
      <div className="post-actions">
        <button className="action-btn">
          <FaVideo /> Reels
        </button>
        <button className="action-btn">
          <FaBroadcastTower /> Live
        </button>
      </div>

     
      <div className="manage-posts">
        <button className="action-btn full-width">
          <FaEdit /> Manage Posts
        </button>
      </div>
    </div>
  );
}
