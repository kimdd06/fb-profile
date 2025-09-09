import React from "react";
import "./FriendList.css";

import ashley from "../assets/ashley.jpg";
import erex from "../assets/erex.jpg";
import jaymark from "../assets/jaymark.jpg";
import lance from "../assets/lance.jpg";
import kinneth from "../assets/kinneth.jpg";

const friends = [
  { id: 1, name: "Ashley Jude", img: ashley },
  { id: 2, name: "Erex Cute", img: erex },
  { id: 3, name: "Jaymark Lami", img: jaymark },
  { id: 4, name: "Kinneth super cute", img: kinneth },
  { id: 5, name: "Erex Napud", img: erex },
  { id: 6, name: "Lance inmida", img: lance },
];

export default function FriendList() {
  return (
    <div className="friend-list">
      <div className="friend-list-header">
        <h3>Friends</h3>
        <span className="find-friends">Find Friends</span>
      </div>

      <div className="friends-grid">
        {friends.map((f) => (
          <div key={f.id} className="friend-card">
            <img src={f.img} alt={f.name} />
            <p>{f.name}</p>
          </div>
        ))}
      </div>

      <div className="see-all-friends">See all Friends</div>
    </div>
  );
}
