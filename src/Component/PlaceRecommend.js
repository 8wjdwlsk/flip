import { useParams, Link } from "react-router-dom";
import "../App.css";
import React, { useState } from "react";

const mockPlaces = [
  { name: "시부야 스크램블", desc: "시부야 중심가의 유명한 교차로" },
  { name: "하라주쿠 다케시타 거리", desc: "패션과 먹거리의 거리" },
  { name: "센소지", desc: "도쿄의 대표적인 사찰" },
  { name: "스카이트리", desc: "도쿄를 한눈에 볼 수 있는 전망 타워" },
  { name: "도쿄 돔", desc: "야구 경기장 및 이벤트 장소" },
  { name: "신주쿠 교엔", desc: "도심 속 일본 정원" },
  { name: "돈키호테 쇼핑", desc: "24시간 쇼핑과 먹거리" },
];

const PlaceRecommend = ({ onSelectPlace, onClose }) => {
  const [search, setSearch] = useState("");

  const filteredPlaces = mockPlaces.filter((p) =>
    p.name.includes(search)
  );

  return (
    <div className="place-recommend-container">
      <div className="place-recommend-header">
        <input
          type="text"
          placeholder="장소 검색"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="place-search-input"
        />
        <button onClick={onClose} className="btn-close">닫기</button>
      </div>

      <div className="place-list">
        {filteredPlaces.map((place, i) => (
          <div key={i} className="place-item">
            <div className="place-name">{place.name}</div>
            <div className="place-desc">{place.desc}</div>
            <button
              className="btn-select-place"
              onClick={() => onSelectPlace(place.name)}
            >
              선택
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlaceRecommend;