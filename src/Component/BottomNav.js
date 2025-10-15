import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Calendar, Wallet, Star, Sun } from "lucide-react";
import "../App.css";

function BottomNav() {
  const location = useLocation();

  const tabs = [
    { path: "/", icon: Home, label: "홈" },
    { path: "/schedule", icon: Calendar, label: "일정" },
    { path: "/expenses", icon: Wallet, label: "경비" },
    { path: "/smart-assist", icon: Sun, label: "스마트" },
    { path: "/deal", icon: Star, label: "핫딜" }
  ];

  return (
    <div className="bottom-nav">
      {tabs.map((tab) => (
        <Link
          key={tab.path}
          to={tab.path}
          className={location.pathname === tab.path ? "active" : ""}
        >
          <tab.icon />
          <span>{tab.label}</span>
        </Link>
      ))}
    </div>
  );
}

export default BottomNav;
