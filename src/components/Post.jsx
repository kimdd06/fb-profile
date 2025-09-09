import React from "react";
import { FaEllipsisH, FaHeart, FaShare, FaRegComment, FaThumbsUp } from "react-icons/fa";
import "./Post.css";

import avatarMain from "../assets/ME.jpg";
import avatarShared from "../assets/uni.jpg"; 
import postPic from "../assets/bdjaymark.jpg"; 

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
            <h5>University Student Council - Pagadian</h5>
            <span className="date">Aug 28</span>
          </div>
        </div>
        <p className="caption">Happy Birthday to the ever-reliable, gentle giant So(a)riano! 
You may be soft-spoken, but your presence is deeply felt by everyone lucky enough to know you. You are proof that power doesn’t always roar—sometimes, it walks gently and supports others in the most sincere ways.
In your quiet strength lies something so comforting and grounding. You don’t seek the spotlight, but your consistency and dependability shine brighter than most. You’re the kind of person we know we can always count on. 
May your birthday be filled with peace, warmth, and all the quiet joy you so fully deserve.</p>
        <img src={postPic} alt="shared post" className="shared-img" />
      </div>

     
      <div className="reactions">
        <div className="left">
          <FaThumbsUp className="like-icon" />
          <FaHeart className="heart" />
          <span>Erex Andrei + 12</span>
        </div>
        <div className="right">
          <span>3 comments</span>
          <span>1 share</span>
        </div>
      </div>

     
      <div className="post-actions">
        <button className="action-btn">
          <FaHeart /> Like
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

