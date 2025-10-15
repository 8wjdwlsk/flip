import React, { useState } from "react";
import "../App.css";
import PlaceRecommend from "../Component/PlaceRecommend";

const Schedule = () => {
  const [schedules, setSchedules] = useState([
    { day: 1, title: "", desc: "", time: "" },
    { day: 2, title: "", desc: "", time: "" },
    { day: 3, title: "", desc: "", time: "" },
  ]);

  const [selectedIndex, setSelectedIndex] = useState(null); // 현재 편집 중인 일정
  const [showPlace, setShowPlace] = useState(false); // PlaceRecommend 표시

  const addSchedule = () => {
    setSchedules([
      ...schedules,
      { day: schedules.length + 1, title: "", desc: "", time: "" },
    ]);
  };

  const updateSchedule = (index, field, value) => {
    const newSchedules = [...schedules];
    newSchedules[index][field] = value;
    setSchedules(newSchedules);
  };

  const handleSelectPlace = (placeName) => {
    if (selectedIndex !== null) {
      updateSchedule(selectedIndex, "title", placeName);
    }
    setShowPlace(false);
    setSelectedIndex(null);
  };

  return (
    <div className="schedule-page">
      <h2>나의 여행 일정</h2>

      <div className="schedule-card">
        <div className="schedule-list">
          {schedules.map((s, i) => (
            <div key={i} className="schedule-item">
              <div className="schedule-item-number">{s.day}</div>
              <div className="schedule-item-content">
                <input
                  type="text"
                  className="schedule-item-title-input"
                  value={s.title}
                  placeholder="여행지 입력"
                  readOnly
                  onClick={() => {
                    setSelectedIndex(i);
                    setShowPlace(true);
                  }}
                />
                <input
                  type="text"
                  className="schedule-item-desc-input"
                  value={s.desc}
                  placeholder="메모를 입력하세요..."
                  onChange={(e) => updateSchedule(i, "desc", e.target.value)}
                />
                <input
                  type="text"
                  className="schedule-item-time-input"
                  value={s.time}
                  placeholder="시간 입력 (예: 09:00 - 18:00)"
                  onChange={(e) => updateSchedule(i, "time", e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="btn-primary" onClick={addSchedule}>
        + 새 일정 추가하기
      </button>

      {showPlace && (
        <PlaceRecommend
          onSelectPlace={handleSelectPlace} // 선택 후 반영
          onClose={() => setShowPlace(false)}
        />
      )}
    </div>
  );
};

export default Schedule;