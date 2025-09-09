import React from "react";
import Navbar from "./components/Navbar";
import ProfileHeader from "./components/ProfileHeader";
import Tabs from "./components/Tabs";
import Intro from "./components/Intro";
import CreatePost from "./components/CreatePost";
import FriendList from "./components/FriendList";
import Post from "./components/Post";
import Postsec from "./components/Postsec";
import "./App.css";
import "./components/ProfileHeader.css";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="content">
        <ProfileHeader />
        <Tabs />
        <Intro />
        <FriendList />
         <CreatePost />
        <Post />
        <Postsec />
      </div>
    </div>
  );
}
