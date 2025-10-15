import React, { useState, useEffect } from "react";
import { Users, Plus } from "lucide-react";
import "../App.css";

const commonTrips = [
  {
    t: "휴양지 여행",
    d: "따뜻한 나라로 떠나요",
    season: "all",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80"
  },
  {
    t: "도시 탐방",
    d: "새로운 문화와 만남",
    season: "all",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&q=80"
  },
  {
    t: "중남미 모험",
    d: "정글과 유적 탐험",
    season: "all",
    image: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8JUVDJUE0JTkxJUVCJTgyJUE4JUVCJUFGJUI4fGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400"
  },
  {
    t: "호주 대자연",
    d: "도시와 대자연의 만남",
    season: "all",
    image: "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8JUVEJTk4JUI4JUVDJUEzJUJDfGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400"
  }
];

const cities = [
  { name: "체코 프라하", desc: "동화 같은 중세 도시의 매력", image: "https://images.unsplash.com/photo-1458150945447-7fb764c11a92?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8JUVDJUIyJUI0JUVDJUJEJTk0fGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400" },
  { name: "프랑스 파리", desc: "예술과 낭만의 도시", image: "https://images.unsplash.com/photo-1553455427-c38fa28dc586?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fCVFRCU4QyU4QyVFQiVBNiVBQ3xlbnwwfDB8MHx8fDI%3D&auto=format&fit=crop&q=60&w=400" },
  { name: "일본 교토", desc: "고즈넉한 전통과 현대의 조화", image: "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8JUVBJUI1JTkwJUVEJTg2JUEwfGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400" },
  { name: "미국 샌프란시스코", desc: "자유분방한 문화의 도시", image: "https://images.unsplash.com/photo-1500111709600-7761aa8216c7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8JUVDJTgzJThDJUVEJTk0JTg0JUVCJTlFJTgwJUVDJThCJTlDJUVDJThBJUE0JUVDJUJEJTk0fGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400" },
  { name: "스페인 바르셀로나", desc: "햇살과 예술의 해변 도시", image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8JUVCJUIwJTk0JUVCJUE1JUI0JUVDJTg1JTgwJUVCJUExJTlDJUVCJTgyJTk4fGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400" },
  { name: "아이슬란드 레이캬비크", desc: "자연과 모험의 나라", image: "https://images.unsplash.com/photo-1606130503037-6a8ef67c9d2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8JUVCJUEwJTg4JUVDJTlEJUI0JUVDJUJBJUFDJUVCJUI5JTg0JUVEJTgxJUFDfGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400" },
  {
    emoji: "🏝️",
    name: "몰디브 말레",
    desc: "에메랄드빛 바다와 리조트",
    image: "https://images.unsplash.com/photo-1620065487644-1080510335f5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fCVFQiVBQSVCMCVFQiU5NCU5NCVFQiVCOCU4QyUyMCVFQiVBNyU5MCVFQiVBMCU4OHxlbnwwfDB8MHx8fDI%3D&auto=format&fit=crop&q=60&w=400"
  },
  {
    emoji: "🕌",
    name: "UAE 두바이",
    desc: "사막 위의 미래 도시",
    image: "https://images.unsplash.com/flagged/photo-1559717201-fbb671ff56b7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8JUVCJTkxJTkwJUVCJUIwJTk0JUVDJTlEJUI0fGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400"
  },
  {
    emoji: "🦘",
    name: "호주 시드니",
    desc: "오페라 하우스와 항구의 도시",
    image: "https://images.unsplash.com/photo-1683087818969-b6b703238770?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTc0fHwlRUMlOEIlOUMlRUIlOTMlOUMlRUIlOEIlODh8ZW58MHwwfDB8fHwy&auto=format&fit=crop&q=60&w=400"
  },
  {
    emoji: "🏔️",
    name: "스위스 인터라켄",
    desc: "알프스의 절경을 품은 도시",
    image: "https://images.unsplash.com/photo-1578569516094-33063f8acb44?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8JUVDJTlEJUI4JUVEJTg0JUIwJUVCJTlEJUJDJUVDJUJDJTg0fGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400"
  },
  {
    emoji: "🕍",
    name: "헝가리 부다페스트",
    desc: "낭만적인 다뉴브강의 야경",
    image: "https://images.unsplash.com/photo-1610752400564-c97cbbb5cfba?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8JUVCJUI2JTgwJUVCJThCJUE0JUVEJThFJTk4JUVDJThBJUE0JUVEJThBJUI4fGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400"
  },
  {
    emoji: "🌆",
    name: "싱가포르",
    desc: "정원과 미래가 공존하는 도시",
    image: "https://images.unsplash.com/photo-1574227492706-f65b24c3688a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8JUVDJThCJUIxJUVBJUIwJTgwJUVEJThGJUFDJUVCJUE1JUI0fGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400"
  },
  {
    emoji: "🍜",
    name: "타이 방콕",
    desc: "거리 음식과 활기찬 시장",
    image: "https://images.unsplash.com/photo-1513568720563-6a5b8c6caab3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fCVFQiVCMCVBOSVFQyVCRCU5NXxlbnwwfDB8MHx8fDI%3D&auto=format&fit=crop&q=60&w=400"
  },
  {
    emoji: "🏯",
    name: "중국 상하이",
    desc: "전통과 미래가 만나는 곳",
    image: "https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8JUVDJTgzJTgxJUVEJTk1JTk4JUVDJTlEJUI0fGVufDB8MHwwfHx8Mg%3D%3D&auto=format&fit=crop&q=60&w=400"
  },
];

const seasonImages = {
  spring: "https://images.unsplash.com/photo-1617089268741-035d1a43fad9?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=400",
  summer: "https://images.unsplash.com/photo-1551506448-074afa034c05?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=400",
  autumn: "https://images.unsplash.com/photo-1507967669805-c23336beea5b?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=400",
  winter: "https://images.unsplash.com/photo-1608889175112-8938c1d5221f",
};

// ========== 유틸리티 함수 ==========
function getCurrentSeason() {
  const month = new Date().getMonth() + 1;
  if ([3, 4, 5].includes(month)) return "spring";
  if ([6, 7, 8].includes(month)) return "summer";
  if ([9, 10, 11].includes(month)) return "autumn";
  return "winter";
}

function getSeasonText(season) {
  const seasonTexts = {
    spring: "🌸 따뜻한 벚꽃 여행 어때요?",
    summer: "🏖️ 시원한 바다로 떠나볼까요?",
    autumn: "플립 추천 🍂\n가을 여행지 보러가기  ",
    winter: "⛄ 눈 내리는 여행지로 떠나봐요.",
  };
  return seasonTexts[season] || "✈️ 여행하기 좋은 날이에요!";
}

// ========== 메인 컴포넌트 ==========
function Home() {
  const [hasSchedule, setHasSchedule] = useState(true);
  const [totalExpenses] = useState(50000);
  const [peopleCount] = useState(2);
  const [city, setCity] = useState(cities[0]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slideCount = 2;
  const perPersonExpense = totalExpenses / peopleCount;
  const currentSeason = getCurrentSeason();
  const seasonText = getSeasonText(currentSeason);
  const backgroundImage = seasonImages[currentSeason];

  const filteredTrips = commonTrips.filter(
    (trip) => trip.season === currentSeason || trip.season === "all"
  );

  // 배너 자동 슬라이드
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // 랜덤 도시 선택
  const handleCityReset = () => {
    let randomCity;
    do {
      randomCity = cities[Math.floor(Math.random() * cities.length)];
    } while (randomCity.name === city.name);
    setCity(randomCity);
  };

  return (
    <div className="content">
      {/* 일정 토글 버튼 */}
      <div className="toggle-button">
        <button onClick={() => setHasSchedule(!hasSchedule)} className="plan-button">
          {hasSchedule ? "일정 없는 상태로 보기" : "일정 있는 상태로 보기"}
        </button>
      </div>

      {hasSchedule ? (
        <ScheduleView
          totalExpenses={totalExpenses}
          peopleCount={peopleCount}
          perPersonExpense={perPersonExpense}
        />
      ) : (
        <EmptyStateView
          setHasSchedule={setHasSchedule}
          filteredTrips={filteredTrips}
          seasonText={seasonText}
          backgroundImage={backgroundImage}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
          slideCount={slideCount}
          city={city}
          handleCityReset={handleCityReset}
        />
      )}
    </div>
  );
}

// ========== 서브 컴포넌트 ==========
function ScheduleView({ totalExpenses, peopleCount, perPersonExpense }) {
  return (
    <div className="main">
      <div className="card">
        <div className="cardTitle">오늘의 일정</div>
        <ul className="scheduleList">
          <li>
            <span className="stepNumber">1</span>
            <span className="stepText">센소지</span>
          </li>
          <li>
            <span className="stepNumber">2</span>
            <span className="stepText">스카이트리</span>
          </li>
          <li>
            <span className="stepNumber">3</span>
            <span className="stepText">아메요코</span>
          </li>
        </ul>
      </div>

      <div className="card">
        <div className="cardTitle">오늘의 경비</div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>총 지출</span>
          <span>₩{totalExpenses.toLocaleString()}</span>
        </div>
        <div>
          {peopleCount}명 기준 • 1인당 ₩{Math.round(perPersonExpense).toLocaleString()}
        </div>
      </div>
    </div>
  );
}

function EmptyStateView({
  setHasSchedule,
  filteredTrips,
  seasonText,
  backgroundImage,
  currentSlide,
  setCurrentSlide,
  slideCount,
  city,
  handleCityReset,
}) {
  return (
    <div className="emptyState">
      <div className="plan">
        <h2>아직 여행 일정이 없어요</h2>
        <p>
          새로운 여행을 계획하고
          <br />
          잊지 못할 추억을 만들어보세요!
        </p>
        <div>
          <button className="btnPrimary" onClick={() => setHasSchedule(true)}>
            <Plus /> 새 여행 계획하기
          </button>
        </div>
      </div>

      <div className="home-page">
        {/* 계절별 추천 여행 */}
        <SeasonalTripsSection
          seasonText={seasonText}
          backgroundImage={backgroundImage}
          filteredTrips={filteredTrips}
        />

        {/* 배너 슬라이더 */}
        <BannerSection
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
          slideCount={slideCount}
        />

        {/* 랜덤 도시 추천 */}
        <CityRecommendation city={city} handleCityReset={handleCityReset} />
      </div>
    </div>
  );
}

function SeasonalTripsSection({ seasonText, backgroundImage, filteredTrips }) {
  return (
    <div className="card-container">
      <h3>플립이 추천하는 인기여행지</h3>
      <div className="tripScroll">
        {/* 시즌 카드 (고정) */}
        <div
          className="tripCard season-card"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="overlay">
            <p className="season-text">{seasonText}</p>
          </div>
        </div>
        {/* 여행 추천 카드 */}
        {filteredTrips.map((trip, idx) => (
          <div
            key={idx}
            className="tripCard clickable"
            style={trip.image ? {
              backgroundImage: `url(${trip.image})`,
            } : {}}
          >
            <div className={trip.image ? "overlay" : ""}>
              <div className="title">{trip.t}</div>
              <div className="text">{trip.d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BannerSection({ currentSlide, setCurrentSlide, slideCount }) {
  return (
    <div className="banner-section">
      <h3>여행갈 때 챙겨가세요!</h3>
      <div
        className="banner-slider"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        <div className="banner-slide">
          <div className="banner-esim">
            <div className="main-text">
              <span className="banner-ico"></span>
              <div>
                <h2>글로벌 e-sim</h2>
                <p className="text">전 세계 어디서나 연결 가능</p>
              </div>
            </div>
            <ul className="check">
              <li>
                <span className="check-ico"></span> 간편 설치
              </li>
              <li>
                <span className="check-ico"></span> 무제한 데이터
              </li>
              <li>
                <span className="check-ico"></span> 190+ 국가
              </li>
            </ul>
            <button>만원 할인 쿠폰 받으러가기</button>
            <div className="banner-img"></div>
          </div>
        </div>

        <div className="banner-slide">
          <div className="banner insurance">
            <div className="insurance-title">
              <span className="samsung"></span>
              <div className="insurance-text">
                <h2>안전한 여행의 준비물</h2>
                <p>여행 중 갑작스런 사고도 걱정없어요</p>
                <span>삼성화재 다이렉트 ㅣ 여행자보험</span>
              </div>
            </div>


            <button>내 보험료 확인하기</button>
          </div>
        </div>
      </div>

      <div className="banner-dots">
        {[...Array(slideCount)].map((_, i) => (
          <span
            key={i}
            className={`dot ${i === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}

function CityRecommendation({ city, handleCityReset }) {
  return (
    <div className="random-city">
      <h3>이 도시는 어때요? 플립 랜덤 도시 추천</h3>
      <div
        className="city-card"
        style={{
          backgroundImage: `url(${city.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="overlay">
          <div className="city-card__name">{city.name}</div>
          <div className="city-card__desc">{city.desc}</div>
        </div>
      </div>
      <div className="city-card__button-group">
          <button
            className="city-card__button--reset"
            onClick={handleCityReset}
          >
            🎲 다른 도시 추천받기
          </button>
        </div>
    </div>
  );
}


export default Home;