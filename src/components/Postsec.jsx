import React from "react";
import { FaEllipsisH, FaShare,  FaHeart, FaRegComment, FaThumbsUp, FaLaugh  } from "react-icons/fa";
import "./Post.css";

import avatarMain from "../assets/ME.jpg";
import avatarShared from "../assets/erex.jpg"; 
import postPic from "../assets/postnierex.jpg";

export default function SharedPost() {
  return (
    <div className="shared-post">
     
      <div className="post-header">
        <img src={avatarMain} alt="avatar" className="avatar" />
        <div className="post-info">
          <h4>Roque Kim</h4>
          <span className="date">Aug 28</span>
        </div>
        <FaEllipsisH className="menu-icon" />
      </div>

     
      <div className="shared-container">
        <div className="shared-header">
          <img src={avatarShared} alt="shared avatar" className="shared-avatar" />
          <div className="shared-info">
            <h5>Erex Andrei</h5>
            <span className="date">Aug 28</span>
          </div>
        </div>
        <p className="caption">
          😋
        </p>
        <img src={postPic} alt="shared post" className="shared-img" />
      </div>

    
      <div className="reactions">
        <div className="left">
          <FaThumbsUp className="like-icon" />
          <span>Erex Andrei + 20</span>
        </div>
        <div className="right">
          <span>3 comments</span>
          <span>1 share</span>
        </div>
      </div>

      <div className="post-actions">
        <button className="action-btn">
          <FaThumbsUp /> Like
        </button>
        <button className="action-btn">
          <FaRegComment /> Comment
        </button>
        <button className="action-btn">
          <FaShare /> Share
        </button>
      </div>
    </div>
  );
}
