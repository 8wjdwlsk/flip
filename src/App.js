import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Schedule from "./Pages/Schedule";
import BottomNav from "./Component/BottomNav";
import "./App.css";
import splashImg from "./main.png";
import Expenses from "./Pages/Expenses";
import PlaceRecommend from "./Component/PlaceRecommend";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [search, setSearch] = useState("");

  // 스플래시는 앱 시작 시 한 번만
  useEffect(() => {
    const alreadyShown = localStorage.getItem("splashShown");
    if (!alreadyShown) {
      const timer = setTimeout(() => {
        setShowSplash(false);
        localStorage.setItem("splashShown", "true");
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setShowSplash(false);
    }
  }, []);

  if (showSplash) {
    return (
      <div className="splash">
        <img src={splashImg} alt="Splash" className="splash-image" />
      </div>
    );
  }

  return (
    <div className="app">
      {/* 공통 헤더 */}
      <div className="header">
        <div className="header-top">
          <h1>FLIP</h1>
          <div className="myButton"></div>
        </div>
        <input
          type="text"
          placeholder="여행지를 검색하세요..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="searchInput"
        />
      </div>

      {/* 페이지 렌더링 */}
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home search={search} />} />
          <Route path="/schedule" element={<Schedule search={search} />} />
          <Route path="/expenses" element={<Expenses search={search} />} />
          <Route path="/recommend/:title" element={<PlaceRecommend />} />
        </Routes>
      </div>

      {/* 하단 네비 */}
      <BottomNav />

      {/* Footer */}
      <footer className="site-footer">
        <small>&copy; {new Date().getFullYear()} FLIP</small>
      </footer>
    </div>
  );
}

export default App;