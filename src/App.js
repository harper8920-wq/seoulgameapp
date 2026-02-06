import React, { useState, useEffect } from "react";

// --- Icons (內嵌 SVG 以解決 CodeSandbox 依賴與版本相容性問題) ---
const createIcon =
  (svgContent) =>
  ({ className, ...props }) =>
    (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        {...props}
      >
        {svgContent}
      </svg>
    );

// 定義所有用到的圖示
const MapIcon = createIcon(
  <>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </>
);
const Users = createIcon(
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </>
);
const Calendar = createIcon(
  <>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </>
);
const Utensils = createIcon(
  <>
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
    <path d="M7 2v20" />
    <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
  </>
);
const Info = createIcon(
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </>
);
const ChevronRight = createIcon(<path d="m9 18 6-6-6-6" />);
const ArrowLeft = createIcon(
  <>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </>
);
const Hotel = createIcon(
  <>
    <path d="M10 22v-6.57" />
    <path d="M12 11h.01" />
    <path d="M12 7h.01" />
    <path d="M14 15.43V22" />
    <path d="M15 16a5 5 0 0 0-6 0" />
    <path d="M16 11h.01" />
    <path d="M16 7h.01" />
    <path d="M8 11h.01" />
    <path d="M8 7h.01" />
    <rect x="4" y="2" width="16" height="20" rx="2" />
  </>
);
const AlertTriangle = createIcon(
  <>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </>
);
const CreditCard = createIcon(
  <>
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </>
);
const Star = createIcon(
  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
);
const Heart = createIcon(
  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
);
const Sparkles = createIcon(
  <>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1-1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
  </>
);
const BedDouble = createIcon(
  <>
    <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
    <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
    <path d="M12 4v6" />
    <path d="M2 18h20" />
  </>
);
const FileText = createIcon(
  <>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </>
);
const CheckCircle = createIcon(
  <>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <path d="m9 11 3 3L22 4" />
  </>
);
const Globe = createIcon(
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    <path d="M2 12h20" />
  </>
);
const ExternalLink = createIcon(
  <>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </>
);
const Zap = createIcon(
  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
);
const Plug = createIcon(
  <>
    <path d="M12 22v-5" />
    <path d="M9 8V2" />
    <path d="M15 8V2" />
    <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
  </>
);
const User = createIcon(
  <>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </>
);
const Trophy = createIcon(
  <>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17" />
    <path d="M14 14.66V17" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </>
);
const Phone = createIcon(
  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
);
const Tablet = createIcon(
  <>
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <line x1="12" x2="12.01" y1="18" y2="18" />
  </>
);
const Backpack = createIcon(
  <>
    <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
    <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    <path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5" />
  </>
);
const Calculator = createIcon(
  <>
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <line x1="8" x2="16" y1="6" y2="6" />
    <line x1="16" x2="16" y1="14" y2="18" />
    <path d="M16 10h.01" />
    <path d="M12 10h.01" />
    <path d="M8 10h.01" />
    <path d="M12 14h.01" />
    <path d="M8 14h.01" />
    <path d="M12 18h.01" />
    <path d="M8 18h.01" />
  </>
);
const X = createIcon(<path d="M18 6 6 18M6 6l12 12" />);
const Send = createIcon(
  <>
    <line x1="22" x2="11" y1="2" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </>
);
const Joystick = createIcon(
  <>
    <path d="M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z" />
    <path d="M6 15v-2" />
    <path d="M12 15V9" />
    <circle cx="12" cy="6" r="3" />
  </>
);

// 提取共用組件以優化效能
const PixelCard = ({ children, className = "", onClick }) => (
  <div
    onClick={onClick}
    className={`relative bg-white border-4 border-indigo-900 p-5 shadow-[6px_6px_0px_0px_#FFC0CB] active:translate-y-1 active:shadow-[2px_2px_0px_0px_#FFC0CB] transition-all cursor-pointer rounded-none ${className}`}
  >
    {children}
  </div>
);

const PixelButton = ({
  children,
  onClick,
  active,
  colorClass = "bg-pink-400",
}) => (
  <button
    onClick={onClick}
    className={`flex-1 flex flex-col items-center justify-center p-3 border-2 border-indigo-900 font-mono text-sm font-bold rounded-lg
      ${
        active
          ? "bg-yellow-300 text-indigo-900 translate-y-1"
          : `${colorClass} text-white hover:opacity-90 shadow-[4px_4px_0px_0px_#4338ca] active:translate-y-1 active:shadow-none`
      } 
      transition-all`}
  >
    {children}
  </button>
);

// 打字機特效組件
const TypingEffect = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [delta, setDelta] = useState(100);

  const messages = [
    "> 正在掃描覺醒者身分...",
    "> 目的地：首爾（危險等級：SSS）",
    "> 支援金幣待儲值，等待指令中...",
    "> 希望乾媽不要亂打人ㅠㅠ",
    "> 目前預測天氣：晴天",
    "> 韓國是免稅，不是免費...",
  ];

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => {
      clearInterval(ticker);
    };
  }, [text, delta]);

  const tick = () => {
    let i = loopNum % messages.length;
    let fullText = messages[i];
    let updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta((prevDelta) => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(2000); // 停頓時間
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(100); // 恢復打字速度
    } else {
      setDelta(100);
    }
  };

  return (
    <div className="h-6 flex items-center justify-center z-10">
      <span className="font-mono text-xs md:text-sm font-bold text-indigo-600">
        {text}
        <span className="animate-pulse border-r-2 border-indigo-600 ml-1">
          &nbsp;
        </span>
      </span>
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState("login");
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [playerName, setPlayerName] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  const [nextLevelToClick, setNextLevelToClick] = useState(1);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  // 成就系統 State
  const [achievementUnlocked, setAchievementUnlocked] = useState(() => {
    try {
      return localStorage.getItem("seoul_achievement") === "true";
    } catch (e) {
      return false;
    }
  });

  // 當成就解鎖時寫入 LocalStorage
  useEffect(() => {
    if (achievementUnlocked) {
      localStorage.setItem("seoul_achievement", "true");
    }
  }, [achievementUnlocked]);

  // 新增狀態：匯率
  const [currencyInput, setCurrencyInput] = useState("");
  const [exchangeRate, setExchangeRate] = useState(42); // 預設值，之後會被 API 覆蓋

  // 自動抓取匯率
  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/TWD")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates && data.rates.KRW) {
          setExchangeRate(data.rates.KRW);
        }
      })
      .catch((err) => console.error("匯率抓取失敗，使用預設值", err));
  }, []);

  // 自動捲動到最上方
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, selectedDay, selectedGuide]);

  // 1. DATA DEFINITIONS
  const serverInfo = {
    dates: "2026.05.23(SAT)-05.31(SUN)",
    hotel: "HOTEL BOTANIK (EULJIRO-3GA)",
    rule: "💖 隊長理智守護魔法 (CAPTAIN SANITY MAGIC) - 隊長偶爾會出現BUG，請用愛與包容守護隊長的San值。",
  };

  const parties = [
    {
      name: "P1: 先遣小隊 (2P)",
      in: "IN : 05/23 13:20 > 16:50 (KE186)",
      out: "OUT: 05/31 16:10 > 17:50 (KE187)",
    },
    {
      name: "P2: 後援小隊 (3P)",
      in: "IN : 05/26 13:20 > 16:50 (KE186)",
      out: "OUT: 05/31 16:10 > 17:50 (KE187)",
    },
  ];

  const quests = [
    {
      level: 1,
      date: "05/23 (SAT)",
      area: "乙支路新手村",
      title: "登入首爾：隱藏寶藏",
      players: "先遣小隊",
      details: [
        { time: "16:50", action: "系統: 抵達仁川 T2", desc: "通關入境。" },
        {
          time: "17:30",
          action: "移動: 前往存檔點",
          desc: "BUS 6015 / AREX > 2號線 > 乙支路3街。",
        },
        {
          time: "19:30",
          type: "food",
          title: "晚餐: 隨機應變",
          desc: "視當下體力與心情決定。在乙支路巷弄自由探索。",
        },
      ],
    },
    {
      level: 2,
      date: "05/24 (SUN)",
      area: "恩平聖域",
      title: "隱世地圖：神秘北漢山",
      players: "先遣小隊",
      details: [
        {
          time: "AM",
          action: "任務: 佔領據點",
          desc: "前往 1人1杯（1인1잔） 頂樓，獲得 [北漢山全景] Buff。",
        },
        {
          time: "PM",
          action: "治癒: 心靈淨化",
          desc: "恩平歷史博物館 & 津寬寺。",
        },
        {
          time: "EVENT",
          type: "event",
          title: "[隱藏事件]",
          desc: "蓮池院。回復 MP (Max)。",
        },
        {
          time: "DINNER",
          type: "food",
          title: "晚餐: 雞林辣燉雞湯 (暫定)",
          desc: "蒜泥滿滿，體力回復。",
        },
      ],
    },
    {
      level: 3,
      date: "05/25 (MON)",
      area: "皇城藝文特區",
      title: "屬性提升：歷史與藝術",
      players: "先遣小隊",
      details: [
        {
          time: "ALL DAY",
          action: "屬性提升: 藝術鑑賞",
          desc: "MMCA 國立現代美術館。藝術值 +10。",
        },
        {
          time: "SIDE",
          type: "event",
          title: "支線任務: 王室秘寶",
          desc: "前往國立古宮博物館。歷史知識 +20。",
        },
        {
          time: "DINNER",
          type: "food",
          title: "稀有料理: 新羅製麵 (暫定)",
          desc: "香辣章魚拌刀切麵。辣度 +50。",
        },
      ],
    },
    {
      level: 4,
      date: "05/26 (TUE)",
      area: "水原星空塔",
      title: "史詩級會合：星空圖書館",
      players: "全員集結",
      details: [
        {
          time: "BREAKFAST",
          type: "food",
          title: "道具: Egg Drop",
          desc: "鍾路店。能量 +30。",
        },
        {
          time: "10:00",
          action: "快速傳送: 水原",
          desc: "首爾站 > KTX > 水原站 > 1號線 > 華西站。",
        },
        {
          time: "11:00",
          action: "朝聖: 星空圖書館",
          desc: "水原 Starfield。絕美挑高書牆打卡點。知識 +10",
        },
        { time: "13:20", action: "系統: 支援組登入", desc: "P2 加入隊伍。" },
        {
          time: "20:00",
          type: "food",
          title: "公會聚餐: 山清炭火花園",
          desc: "難度 SSS 排隊名店。黑豬肉燒烤 (暫定)。團隊士氣 +100。",
        },
      ],
    },
    {
      level: 5,
      date: "05/27 (WED)",
      area: "聖水潮流戰區",
      title: "時尚聖地：聖水洞副本",
      players: "全公會",
      details: [
        {
          time: "AM",
          action: "自由時間",
          desc: "睡到自然醒 / 飯店周邊探索。",
        },
        {
          time: "11:00",
          action: "副本: 聖水洞",
          desc: "HAUS NOWHERE SEOUL 開門即抵達 (Open Run)。",
        },
        {
          time: "SWEET",
          type: "food",
          title: "道具: Rain Report",
          desc: "雨中咖啡。",
        },
      ],
    },
    {
      level: 6,
      date: "05/28 (THU)",
      area: "龍山迷宮",
      title: "課金商城與美學鑑賞",
      players: "全公會",
      details: [
        {
          time: "AM",
          action: "鑑賞: Leeum 美術館",
          desc: "三星美術館，需預約入場證。藝術 +10",
        },
        {
          time: "PM",
          action: "商店: 龍山 I'PARK",
          desc: "三棟百貨逛好逛滿。請注意！可能會有隱藏寶箱。",
        },
        {
          time: "NIGHT",
          type: "food",
          title: "獎勵: Pura Chicken",
          desc: "外送炸雞界的 Prada (黑蒜/辣奶油)。",
        },
      ],
    },
    {
      level: 7,
      date: "05/29 (FRI)",
      area: "弘大副本",
      title: "覺醒吧！偶像的絕對領域",
      players: "全公會",
      details: [
        {
          time: "AM",
          action: "睡眠: 魔力回復",
          desc: "睡到自然醒 (HP 全滿)。",
        },
        {
          time: "LUNCH",
          type: "food",
          title: "首領: 豬腳小姐（暫定）",
          desc: "首領技能：蒜泥結界 & 無限麵條。",
        },
        {
          time: "PM",
          action: "散步: 弘大/延南",
          desc: "弘大商圈、追星聖地巡禮。",
        },
        {
          time: "DINNER",
          type: "food",
          title: "治癒: 豚壽百（暫定）",
          desc: "24H 魂之湯飯。消除疲勞 Debuff。",
        },
      ],
    },
    {
      level: 8,
      date: "05/30 (SAT)",
      area: "昌明王城商號",
      title: "皇宮巡禮與最終夜戰",
      players: "全公會",
      details: [
        {
          time: "BREAKFAST",
          type: "food",
          title: "道具: Egg Drop",
          desc: "最後補給。",
        },
        { time: "AM", action: "存檔: 昌德宮", desc: "獲得 [心靈平靜] Buff。" },
        {
          time: "PM",
          action: "掃蕩: 明洞",
          desc: "各式彩妝、潮牌，偶像周邊。金幣 -9999。",
        },
        {
          time: "LUNCH",
          type: "food",
          title: "麵食: 蘭州刀削麵（暫定）",
          desc: "刀削麵名店。",
        },
        {
          time: "NIGHT",
          action: "結局: 駱山公園",
          desc: "城郭夜景 (The Final View)。",
        },
      ],
    },
    {
      level: 9,
      date: "05/31 (SUN)",
      area: "京東廢墟\n回城傳送點",
      title: "最終章：廢墟與歸途",
      players: "全公會",
      details: [
        {
          time: "10:30",
          action: "探索: 京東市場",
          desc: "Starbucks 京東 1960 (廢棄劇院)。",
        },
        { time: "12:30", action: "機場", desc: "前往機場。" },
        { time: "16:10", action: "登出", desc: "伺服器登出。首爾攻略結束！" },
      ],
    },
  ];

  const guideInfo = [
    {
      id: "arrival",
      title: "入境通關",
      desc: "e-Arrival Card 申請攻略。取代紙本入境卡。",
      link: "arrival_detail",
    },
    {
      id: "safety",
      title: "行李與電力",
      desc: "行動電源規則 (非常重要！) & 轉接頭資訊。",
      link: "safety_detail",
    },
    {
      id: "wowpass",
      title: "WOWPASS",
      desc: "韓國旅遊必備神卡。結合換錢、付款、T-Money功能。可直接用台幣儲值韓元，匯率優良。",
      link: null,
      apps: {
        android:
          "https://play.google.com/store/apps/details?id=com.wow.wowpass&pcampaignid=web_share",
        ios: "https://apps.apple.com/us/app/wowpass-go-cashless-in-korea/id1626691440",
      },
    },
    {
      id: "tmoney",
      title: "T-Money",
      desc: "韓國悠遊卡。搭乘地鐵、公車、計程車必備。便利商店可購買與儲值。若有 WOWPASS 則內建此功能。",
      link: null,
    },
    {
      id: "map",
      title: "Naver Map",
      desc: "韓國旅遊必備地圖。Google Map 在韓國無法導航，請務必下載 Naver Map 並註冊會員以使用收藏功能。",
      link: null,
      apps: {
        android:
          "https://play.google.com/store/apps/details?id=com.nhn.android.nmap",
        ios: "https://apps.apple.com/app/id311867728",
      },
    },
    {
      id: "papago",
      title: "Papago",
      desc: "最強韓語翻譯軟體。Naver 出品，翻譯精準度遠勝 Google。支援語音、圖片翻譯，點餐溝通神器。",
      link: null,
      apps: {
        android:
          "https://play.google.com/store/apps/details?id=com.naver.labs.translator",
        ios: "https://apps.apple.com/app/id1147874819",
      },
    },
  ];

  // 初始裝備清單
  const defaultInventory = {
    // 關鍵道具
    "docs-passport": {
      id: "docs-passport",
      label: "伺服器通行證 (護照)",
      checked: false,
    },
    "docs-wowpass": {
      id: "docs-wowpass",
      label: "WOWPASS / T-Money",
      checked: false,
    },
    "docs-esim": { id: "docs-esim", label: "eSIM / 漫遊開通", checked: false },
    "docs-cash": {
      id: "docs-cash",
      label: "通用貨幣 (韓元/台幣)",
      checked: false,
    },
    "docs-wallet": {
      id: "docs-wallet",
      label: "魔法金庫 (錢包)",
      checked: false,
    },
    "gadgets-strap": {
      id: "gadgets-strap",
      label: "防掉落繩索 (手機掛繩)",
      checked: false,
    },

    // 電子裝備
    "gadgets-phone": {
      id: "gadgets-phone",
      label: "通訊裝置 (手機+充電線)",
      checked: false,
    },
    "gadgets-camera": {
      id: "gadgets-camera",
      label: "攝影裝備 (相機+記憶卡)",
      checked: false,
    },
    "gadgets-power": {
      id: "gadgets-power",
      label: "備用能源 (行動電源)",
      checked: false,
    },
    "gadgets-adapter": {
      id: "gadgets-adapter",
      label: "魔力轉接器 (220V)",
      checked: false,
    },
    "gadgets-headphones": {
      id: "gadgets-headphones",
      label: "通訊耳麥 (耳機)",
      checked: false,
    },
    "gadgets-shaver": {
      id: "gadgets-shaver",
      label: "儀容工具 (刮鬍刀)",
      checked: false,
    },

    // 生活補給 (保養/藥品/雜物)
    "potions-meds": {
      id: "potions-meds",
      label: "HP 回復藥 (常備藥)",
      checked: false,
    },
    "potions-wash": {
      id: "potions-wash",
      label: "清潔道具 (牙刷牙膏)",
      checked: false,
    },
    "potions-skincare": {
      id: "potions-skincare",
      label: "魅力藥水 (保養/化妝品)",
      checked: false,
    },
    "potions-mask": {
      id: "potions-mask",
      label: "防毒面具 (口罩)",
      checked: false,
    },
    "potions-sleep": {
      id: "potions-sleep",
      label: "睡眠結界 (耳塞/眼罩)",
      checked: false,
    },
    "potions-laundry": {
      id: "potions-laundry",
      label: "淨化袋 (洗衣袋)",
      checked: false,
    },
    "potions-umbrella": {
      id: "potions-umbrella",
      label: "防護盾 (雨傘)",
      checked: false,
    },

    // 戰鬥裝備 (衣物)
    "gear-clothes": {
      id: "gear-clothes",
      label: "外觀裝備 (換洗衣物)",
      checked: false,
    },
    "gear-jacket": {
      id: "gear-jacket",
      label: "防禦斗篷 (外套)",
      checked: false,
    },
    "gear-shoes": {
      id: "gear-shoes",
      label: "敏捷之靴 (好走的鞋)",
      checked: false,
    },
    "gear-hat": {
      id: "gear-hat",
      label: "頭部裝備 (帽子/墨鏡)",
      checked: false,
    },
    "potions-accessories": {
      id: "potions-accessories",
      label: "裝飾道具 (飾品/梳子)",
      checked: false,
    },
  };

  // 裝備清單狀態
  const [inventoryItems, setInventoryItems] = useState(() => {
    try {
      const saved = localStorage.getItem("seoul_inventory");
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...defaultInventory, ...parsed };
      }
    } catch (e) {
      console.error("LocalStorage read error", e);
    }
    return defaultInventory;
  });

  // 新增重置資料函式
  const resetData = () => {
    if (window.confirm("確定要重置所有進度與存檔嗎？(Reset All Data?)")) {
      try {
        localStorage.removeItem("seoul_achievement");
        localStorage.removeItem("seoul_inventory");
        setAchievementUnlocked(false);
        setNextLevelToClick(1);
        setInventoryItems(defaultInventory);
        setPlayerName("");
        alert("系統已重置，請重新登入。");
      } catch (e) {
        console.error("Reset failed", e);
      }
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem("seoul_inventory", JSON.stringify(inventoryItems));
    } catch (e) {
      console.error("LocalStorage write error", e);
    }
  }, [inventoryItems]);

  const toggleInventory = (id) => {
    setInventoryItems((prev) => ({
      ...prev,
      [id]: { ...prev[id], checked: !prev[id].checked },
    }));
  };

  const getInventoryProgress = () => {
    const total = Object.keys(inventoryItems).length;
    const checked = Object.values(inventoryItems).filter(
      (i) => i.checked
    ).length;
    return Math.round((checked / total) * 100);
  };

  // RENDER FUNCTIONS START HERE

  const handleQuestClick = (quest) => {
    setSelectedDay(quest);

    if (quest.level === nextLevelToClick) {
      if (quest.level === 9) {
        setTimeout(() => {
          setShowEasterEgg(true);
          setAchievementUnlocked(true); // 解鎖成就
          setNextLevelToClick(1);
        }, 500);
      } else {
        setNextLevelToClick((prev) => prev + 1);
      }
    } else if (quest.level === 1) {
      setNextLevelToClick(2);
    } else {
      setNextLevelToClick(1);
    }
  };

  const renderHiddenEnding = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-pink-900/90 animate-fade-in backdrop-blur-sm p-6 font-mono">
      <div className="w-full max-w-sm bg-white border-4 border-indigo-900 p-8 text-center shadow-[0px_0px_50px_rgba(251,207,232,0.5)] relative overflow-hidden rounded-2xl">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <div className="absolute -top-10 -left-10 text-yellow-300 animate-spin-slow">
          <Star className="w-24 h-24" />
        </div>
        <div className="absolute -bottom-10 -right-10 text-pink-300 animate-bounce">
          <Heart className="w-24 h-24" />
        </div>

        <div className="relative z-10 space-y-8">
          <div className="inline-block p-4 rounded-full bg-yellow-300 border-4 border-indigo-900 shadow-[4px_4px_0px_#4338ca]">
            <Trophy className="w-16 h-16 text-indigo-900" />
          </div>

          <div className="space-y-4">
            <div className="text-pink-500 font-black text-xl tracking-widest animate-pulse">
              ACHIEVEMENT UNLOCKED
            </div>
            <h2 className="text-4xl font-black text-indigo-900 leading-tight drop-shadow-sm">
              完美攻略者
              <br />
              <span className="text-blue-400 text-lg">Perfect Traveller</span>
            </h2>
          </div>

          <div className="bg-pink-50 p-6 border-2 border-pink-200 rounded-xl">
            <p className="text-indigo-900 text-xl font-bold leading-relaxed">
              「那麼‧‧‧，
              <br />
              祝各位攻略順利！」
            </p>
            <div className="mt-4 text-pink-400 text-sm font-mono font-bold">
              - FROM 台灣公會長（社畜公主）
            </div>
          </div>

          <button
            onClick={() => setShowEasterEgg(false)}
            className="w-full py-4 bg-pink-500 hover:bg-pink-400 text-white font-bold text-lg border-4 border-indigo-900 shadow-[4px_4px_0px_#4338ca] active:translate-y-1 active:shadow-none transition-all rounded-xl"
          >
            CONTINUE
          </button>
        </div>
      </div>
    </div>
  );

  const renderLogin = () => (
    <div className="flex flex-col items-center h-full text-center p-8 animate-fade-in font-mono bg-pink-50 text-indigo-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-10 left-10 text-pink-200 animate-bounce">
        <Star className="w-12 h-12" />
      </div>
      <div className="absolute bottom-20 right-10 text-blue-200 animate-pulse">
        <Sparkles className="w-16 h-16" />
      </div>

      {/* Main Content - 使用 flex-1 和 justify-center 讓內容垂直居中，但保留彈性 */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-xs space-y-6 z-10">
        <div className="space-y-6 w-full">
          <div className="inline-block px-4 py-1 bg-yellow-300 text-indigo-900 border-2 border-indigo-900 font-bold mb-4 rounded-full text-xs shadow-[2px_2px_0px_0px_#4338ca]">
            VER. 2026.05
          </div>
          <h1
            className="text-5xl leading-tight font-black text-pink-500 drop-shadow-[4px_4px_0px_#4338ca] tracking-tight"
            style={{ textShadow: "4px 4px 0px #4338ca" }}
          >
            首爾副本
            <br />
            <span className="text-4xl">Ｓ級機密任務</span>
          </h1>
          <p className="text-indigo-900 font-bold text-lg tracking-widest bg-white inline-block px-4 py-1 rounded-lg border-2 border-indigo-900 shadow-[4px_4px_0px_0px_#fbcfe8] animate-pulse">
            PRESS START TO LOGIN
          </p>
        </div>

        {/* 插入打字機特效 */}
        <TypingEffect />

        <div className="w-full space-y-6">
          <div className="bg-white border-4 border-indigo-900 p-1 shadow-[6px_6px_0px_0px_#4338ca] rounded-lg">
            <div className="flex items-center bg-pink-50 p-2 rounded border border-indigo-100">
              <User className="w-5 h-5 text-indigo-400 mr-2" />
              <input
                type="text"
                placeholder="輸入代號 (Codename)..."
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="bg-transparent border-none outline-none w-full text-indigo-900 font-bold placeholder-indigo-300"
              />
              <span
                className={`w-2 h-5 bg-indigo-900 ml-1 ${
                  showCursor ? "opacity-100" : "opacity-0"
                }`}
              ></span>
            </div>
          </div>

          <button
            onClick={() => setCurrentView("cover")}
            className="w-full py-4 bg-yellow-400 hover:bg-yellow-300 text-indigo-900 font-black text-xl border-4 border-indigo-900 shadow-[6px_6px_0px_0px_#4338ca] active:translate-y-1 active:shadow-[2px_2px_0px_0px_#4338ca] flex items-center justify-center rounded-xl transition-all"
          >
            <Joystick className="w-6 h-6 mr-2" />
            START GAME
          </button>

          <button
            onClick={resetData}
            className="block mx-auto text-xs font-bold text-indigo-300 hover:text-pink-500 transition-colors border-b border-dashed border-indigo-200 pb-0.5"
          >
            [ 清除存檔重新開始 RESET SAVE ]
          </button>
        </div>
      </div>

      {/* Footer - 使用 mt-4 確保與上方內容有間距，而非絕對定位 */}
      <div className="text-xs text-indigo-400 font-bold mt-4 z-10 pb-4">
        © 2026 SEOUL ADVENTURE TEAM
      </div>
    </div>
  );

  const renderCover = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-8 animate-fade-in font-mono text-indigo-900">
      <div className="w-full max-w-sm bg-white border-4 border-indigo-900 p-5 text-left shadow-[8px_8px_0px_0px_#a5b4fc] rounded-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-yellow-400 text-indigo-900 text-xs font-bold px-3 py-1 border-l-4 border-b-4 border-indigo-900">
          LOBBY
        </div>
        <div className="flex items-center text-indigo-700 mb-3 border-b-2 border-indigo-100 pb-2">
          <Calendar className="w-6 h-6 mr-3" />
          <span className="font-bold text-xl">SERVER INFO</span>
        </div>
        <div className="text-indigo-900 text-sm space-y-3 mb-4 font-bold font-mono">
          <p>♥ PLAYER: {playerName || "TRAVELER"}</p>
          <p>♥ DATE: {serverInfo.dates}</p>
          <p>♥ SAVE: {serverInfo.hotel}</p>
        </div>

        <div className="bg-pink-100 text-pink-700 text-sm p-3 border-2 border-pink-300 rounded-lg leading-relaxed">
          <div className="flex items-center font-bold mb-1 text-base">
            <Heart className="w-4 h-4 mr-2 fill-pink-500" /> WARNING
          </div>
          {serverInfo.rule}
        </div>
      </div>

      <div className="w-full max-w-sm space-y-4">
        {parties.map((party, idx) => (
          <div
            key={idx}
            className="bg-white border-2 border-indigo-900 p-4 text-left rounded-lg shadow-[4px_4px_0px_0px_#ddd6fe]"
          >
            <div className="font-bold text-purple-600 border-b border-gray-100 mb-2 pb-1 flex justify-between text-lg">
              <span>{party.name}</span>
              <span className="text-sm bg-green-200 text-green-800 px-2 py-0.5 rounded">
                READY
              </span>
            </div>
            <div className="text-sm text-indigo-800 font-mono font-medium">
              <div className="mb-1">{party.in}</div>
              <div>{party.out}</div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => setCurrentView("quests")}
        className="w-full max-w-sm py-5 bg-pink-500 hover:bg-pink-400 text-white font-black text-2xl border-4 border-indigo-900 shadow-[6px_6px_0px_0px_#4338ca] active:translate-y-1 active:shadow-[2px_2px_0px_0px_#4338ca] flex items-center justify-center rounded-2xl animate-bounce"
      >
        <Send className="w-8 h-8 mr-3" />
        ENTER WORLD
      </button>
    </div>
  );

  const renderQuestList = () => (
    <div className="p-4 pb-28 space-y-6 font-mono">
      {/* 判斷是否顯示冠軍圖示與金邊效果 */}
      <div
        className={`flex items-center justify-center bg-white border-b-4 ${
          achievementUnlocked
            ? "border-yellow-400 bg-yellow-50"
            : "border-pink-200"
        } p-5 rounded-xl relative overflow-hidden`}
      >
        {achievementUnlocked && (
          <>
            <div className="absolute top-0 right-0 p-2">
              <Trophy className="w-8 h-8 text-yellow-500 fill-yellow-300 drop-shadow-md animate-bounce" />
            </div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300 opacity-50"></div>
          </>
        )}
        <MapIcon
          className={`w-8 h-8 mr-3 ${
            achievementUnlocked ? "text-yellow-600" : "text-pink-500"
          }`}
        />
        <h2
          className={`text-2xl font-bold ${
            achievementUnlocked ? "text-yellow-800" : "text-indigo-900"
          }`}
        >
          主線任務
          {achievementUnlocked && (
            <span className="ml-2 text-sm text-yellow-600">👑</span>
          )}
        </h2>
      </div>

      {/* Grid Layout for Quests */}
      <div className="grid grid-cols-2 gap-3">
        {quests.map((quest) => {
          const isCompleted = nextLevelToClick > quest.level;
          const isActive = nextLevelToClick === quest.level;
          // 如果成就解鎖了，就不再顯示鎖定狀態
          const isLocked =
            !achievementUnlocked && nextLevelToClick < quest.level;

          // 決定卡片樣式
          let cardStyle = "";
          let badgeStyle = "";

          if (achievementUnlocked) {
            // 成就解鎖後的統一白金風格
            cardStyle =
              "bg-white shadow-[4px_4px_0px_0px_#facc15] border-yellow-500";
            badgeStyle = "bg-yellow-100 text-yellow-700 border-yellow-500";
          } else if (isActive) {
            cardStyle =
              "bg-white shadow-[4px_4px_0px_0px_#facc15] z-10 border-indigo-900";
            badgeStyle = "bg-yellow-400 text-indigo-900 border-indigo-900";
          } else if (isCompleted) {
            cardStyle =
              "bg-green-100 shadow-[4px_4px_0px_0px_#22c55e] border-indigo-900";
            badgeStyle = "bg-green-500 text-white border-indigo-900";
          } else {
            // Locked
            cardStyle =
              "bg-gray-200 shadow-[4px_4px_0px_0px_#94a3b8] border-indigo-900";
            badgeStyle = "bg-gray-400 text-white border-indigo-900";
          }

          return (
            <div
              key={quest.level}
              onClick={() => handleQuestClick(quest)}
              className={`
                relative border-4 rounded-xl p-3 flex flex-col justify-between h-40 cursor-pointer transition-all active:scale-95 
                ${cardStyle}
              `}
            >
              {/* Status Badge */}
              <div className="flex justify-between items-start">
                <span
                  className={`text-xs font-black px-2 py-1 rounded border-2 ${badgeStyle}`}
                >
                  LV.{quest.level}
                </span>
                {isCompleted && !achievementUnlocked && (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                )}
                {isLocked && <div className="text-xl opacity-50">🔒</div>}
                {isActive && !achievementUnlocked && (
                  <div className="animate-bounce text-xl">🚩</div>
                )}
                {achievementUnlocked && (
                  <div className="text-xl text-yellow-500">🏆</div>
                )}
              </div>

              {/* Content - 調整位置：移除 mt-2，改為 -mt-1 並增加 pb-2 將內容上推 */}
              <div className="text-center flex-grow flex flex-col justify-center -mt-1 pb-2">
                <div
                  className={`text-sm font-black mb-1 ${
                    isActive || achievementUnlocked
                      ? "text-indigo-500"
                      : "text-gray-500"
                  }`}
                >
                  {quest.date.split(" ")[0]}
                </div>
                <h3
                  className={`font-black text-xl leading-tight whitespace-pre-line ${
                    isActive || achievementUnlocked
                      ? "text-pink-600"
                      : isLocked
                      ? "text-gray-500"
                      : "text-indigo-900"
                  }`}
                >
                  {quest.area}
                </h3>
                {/* Boss Raid Tag for LV 4 */}
                {quest.level === 4 && (
                  <div className="mt-1">
                    <span className="inline-block bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded border border-indigo-900 animate-pulse">
                      BOSS RAIDS
                    </span>
                  </div>
                )}
              </div>

              {/* Footer Indicator */}
              <div className="mt-auto pt-1 flex justify-center">
                <div
                  className={`h-1.5 w-8 rounded-full ${
                    isActive || achievementUnlocked
                      ? "bg-pink-400"
                      : isCompleted
                      ? "bg-green-400"
                      : "bg-gray-300"
                  }`}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderDayDetail = () => {
    if (!selectedDay) return null;
    return (
      <div className="p-4 pb-28 font-mono animate-slide-up">
        <button
          onClick={() => setSelectedDay(null)}
          className="mb-5 flex items-center text-indigo-600 hover:text-pink-500 border-2 border-indigo-900 px-4 py-2 bg-white shadow-[2px_2px_0px_0px_#4338ca] rounded-lg font-bold text-sm"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> RETURN
        </button>

        <div className="bg-white border-4 border-indigo-900 shadow-[8px_8px_0px_0px_#fbcfe8] rounded-xl overflow-hidden">
          <div className="bg-pink-100 p-6 border-b-4 border-indigo-900 text-center pattern-dots">
            <div className="text-pink-500 text-sm mb-2 font-bold">
              LEVEL {selectedDay.level}
            </div>
            <h2 className="text-3xl font-black text-indigo-900 tracking-widest mb-1 whitespace-pre-line">
              {selectedDay.area}
            </h2>
            <div className="text-indigo-500 text-sm font-bold">
              DATE: {selectedDay.date}
            </div>
          </div>

          <div className="p-6 space-y-8">
            {selectedDay.details.map((detail, idx) => (
              <div
                key={idx}
                className="relative pl-6 border-l-4 border-pink-200 ml-2"
              >
                <div
                  className={`absolute -left-[11px] top-1 w-5 h-5 border-2 border-indigo-900 rounded-full ${
                    detail.type === "food"
                      ? "bg-orange-300"
                      : detail.type === "event"
                      ? "bg-purple-300"
                      : "bg-blue-300"
                  }`}
                />
                <div className="mb-2 flex items-center flex-wrap gap-2">
                  <span className="text-xs font-bold bg-indigo-50 text-indigo-900 px-2 py-1 border border-indigo-200 rounded">
                    {detail.time}
                  </span>
                  {detail.type === "food" && (
                    <span className="text-xs text-orange-600 flex items-center font-bold bg-orange-50 px-2 py-0.5 rounded border border-orange-100">
                      <Utensils className="w-3 h-3 mr-1" /> HP RECOVERY
                    </span>
                  )}
                  {detail.type === "event" && (
                    <span className="text-xs text-purple-600 flex items-center font-bold bg-purple-50 px-2 py-0.5 rounded border border-purple-100">
                      <Star className="w-3 h-3 mr-1" /> BONUS
                    </span>
                  )}
                </div>
                <h4
                  className={`font-bold text-lg mb-2 ${
                    detail.type === "food"
                      ? "text-orange-600"
                      : detail.type === "event"
                      ? "text-purple-600"
                      : "text-blue-600"
                  }`}
                >
                  {detail.title || detail.action}
                </h4>
                <p className="text-base text-gray-700 leading-relaxed font-sans font-medium">
                  {detail.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderHotel = () => (
    <div className="p-4 pb-28 space-y-6 font-mono">
      <div className="flex items-center justify-center bg-white border-b-4 border-pink-200 p-5 rounded-xl">
        <Hotel className="w-8 h-8 mr-3 text-pink-500" />
        <h2 className="text-2xl font-bold text-indigo-900">存檔點情報</h2>
      </div>

      <PixelCard className="bg-indigo-50">
        <h3 className="text-2xl font-bold text-indigo-900 mb-3 flex items-center">
          <MapIcon className="w-6 h-6 mr-2" />
          HOTEL BOTANIK
        </h3>
        <p className="text-lg text-indigo-700 font-bold mb-2">
          位於：乙支路三街站 / 世運商街
        </p>
        <div className="text-base text-gray-600 font-sans mb-4 leading-relaxed font-medium">
          交通便利，周邊充滿老舖與文青店。走路可達明洞、益善洞、廣藏市場。
        </div>

        <div className="mb-2">
          <a
            href="https://www.hotelthebotanik.com/html/main.asp"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 bg-white text-indigo-900 text-center font-bold rounded-lg border-2 border-indigo-900 shadow-[2px_2px_0px_0px_#4338ca] active:translate-y-1 active:shadow-none hover:bg-gray-50 transition-all flex items-center justify-center gap-2 text-base"
          >
            <Globe className="w-5 h-5" />
            前往官網 (OFFICIAL WEBSITE)
          </a>
        </div>
      </PixelCard>

      <div className="space-y-5">
        <PixelCard
          onClick={() =>
            window.open(
              "https://www.hotelthebotanik.com/html/room/room_20.asp?ROOM_TYPE=PTW",
              "_blank"
            )
          }
        >
          <div className="flex justify-between items-start mb-3">
            <span className="bg-pink-500 text-white text-sm font-bold px-3 py-1 border-2 border-indigo-900 rounded-md shadow-[2px_2px_0px_0px_#4338ca]">
              P1 專屬
            </span>
            <span className="text-sm text-indigo-600 font-bold bg-pink-100 px-2 py-0.5 border border-pink-200 rounded">
              8 Nights
            </span>
          </div>
          <h4 className="text-lg font-bold text-pink-600 mb-2 flex items-center">
            <BedDouble className="w-5 h-5 mr-2" /> 尊享雙床套房 (Premier Twin
            Suite)
          </h4>
          <div className="text-sm text-gray-600 space-y-2 font-sans bg-gray-50 p-3 rounded border border-gray-200 font-medium">
            <p>📐 空間: 42平方公尺 (寬敞)</p>
            <p>📅 時間: 05/23 - 05/31</p>
            <p>✨ 特點: P1 先遣小隊的長期據點，空間足夠攤開兩個大行李箱。</p>
          </div>
        </PixelCard>

        <PixelCard
          onClick={() =>
            window.open(
              "https://www.hotelthebotanik.com/html/room/room_20.asp?ROOM_TYPE=DFW",
              "_blank"
            )
          }
        >
          <div className="flex justify-between items-start mb-3">
            <span className="bg-blue-500 text-white text-sm font-bold px-3 py-1 border-2 border-indigo-900 rounded-md shadow-[2px_2px_0px_0px_#1e3a8a]">
              P2 專屬
            </span>
            <span className="text-sm text-indigo-600 font-bold bg-blue-100 px-2 py-0.5 border border-blue-200 rounded">
              5 Nights
            </span>
          </div>
          <h4 className="text-lg font-bold text-blue-600 mb-2 flex items-center">
            <Users className="w-5 h-5 mr-2" /> 尊貴豪華家庭房 (Premier Deluxe
            Family Room)
          </h4>
          <div className="text-sm text-gray-600 space-y-2 font-sans bg-gray-50 p-3 rounded border border-gray-200 font-medium">
            <p>📐 空間: 31平方公尺 (舒適)</p>
            <p>📅 時間: 05/26 - 05/31</p>
            <p>✨ 特點: P2 支援組的補給站，適合三人小隊休息。</p>
          </div>
        </PixelCard>
      </div>
    </div>
  );

  const renderArrivalCardDetail = () => (
    <div className="p-4 pb-28 font-mono animate-slide-up">
      <button
        onClick={() => setSelectedGuide(null)}
        className="mb-5 flex items-center text-indigo-600 hover:text-pink-500 border-2 border-indigo-900 px-4 py-2 bg-white shadow-[2px_2px_0px_0px_#4338ca] rounded-lg font-bold text-sm"
      >
        <ArrowLeft className="w-5 h-5 mr-2" /> 返回指南列表
      </button>

      <div className="bg-white border-4 border-indigo-900 shadow-[8px_8px_0px_0px_#fbcfe8] rounded-xl overflow-hidden mb-6">
        <div className="bg-pink-100 p-5 border-b-4 border-indigo-900 text-center">
          <h2 className="text-2xl font-black text-indigo-900">入境通關卷軸</h2>
          <div className="text-pink-500 text-sm mt-1 font-bold">
            e-Arrival Card
          </div>
        </div>

        <div className="p-5 space-y-8">
          {/* e-Arrival Card Section */}
          <div>
            <div className="flex items-center mb-3">
              <span className="bg-blue-500 text-white text-sm font-bold px-3 py-1 rounded border border-indigo-900 mr-3 shadow-[2px_2px_0px_0px_#4338ca]">
                任務
              </span>
              <h3 className="font-bold text-indigo-900 text-xl">
                e-Arrival Card (電子入境卡)
              </h3>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200 text-sm text-gray-700 font-sans space-y-3 font-medium">
              <p>
                📍 <span className="font-bold text-blue-600">用途：</span>{" "}
                取代機上發的黃色紙本入境卡。
              </p>
              <p>
                📍 <span className="font-bold text-blue-600">費用：</span> 免費
                (Free)。
              </p>
              <p>
                ⚡ <span className="font-bold text-orange-600">強烈建議：</span>{" "}
                填寫完畢後會取得 QR
                Code，請截圖存在手機。下飛機後在通關閘口直接掃描 QR Code
                即可，不用在現場找筆寫字，速度快非常多。
              </p>
              <p>
                🌐 <span className="font-bold text-purple-600">申請時機：</span>{" "}
                入境前72小時內提交申報表。
              </p>
              <a
                href="https://www.e-arrivalcard.go.kr/portal/main/index.do"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block w-full py-3 bg-blue-500 text-white text-center font-bold rounded-lg border-2 border-blue-700 shadow-[2px_2px_0px_0px_#1e40af] active:translate-y-1 active:shadow-none hover:bg-blue-400 transition-all flex items-center justify-center gap-2"
              >
                <Globe className="w-5 h-5" />
                前往官方申請網站
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href="https://dailycheska.com/travel/korea-e-arrival-card/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block w-full py-3 bg-indigo-100 text-indigo-700 text-center font-bold rounded-lg border-2 border-indigo-700 shadow-[2px_2px_0px_0px_#4338ca] active:translate-y-1 active:shadow-none hover:bg-indigo-200 transition-all flex items-center justify-center gap-2"
              >
                <FileText className="w-5 h-5" />
                填寫教學攻略 (部落格)
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Check List */}
          <div className="border-t-2 border-indigo-100 pt-6">
            <h4 className="font-bold text-indigo-900 mb-3 flex items-center text-lg">
              <CheckCircle className="w-5 h-5 mr-2 text-pink-500" />
              填寫準備資料 (可直接複製)
            </h4>
            <ul className="text-sm text-gray-600 font-sans list-disc list-inside space-y-3 bg-gray-50 p-4 rounded border border-gray-200 font-medium">
              <li>
                <span className="font-bold text-indigo-700">
                  住宿韓文地址：
                </span>
                <div className="mt-1 p-2 bg-white border border-gray-300 rounded select-all font-mono">
                  서울특별시중구을지로19길23-1
                </div>
              </li>
              <li>
                <span className="font-bold text-indigo-700">
                  住宿英文地址：
                </span>
                <div className="mt-1 p-2 bg-white border border-gray-300 rounded select-all font-mono">
                  23-1, Euljiro 19-gil, Jung-gu, Seoul, 04544, South Korea
                </div>
              </li>
              <li>
                <span className="font-bold text-indigo-700">飯店電話：</span>
                <div className="mt-1 p-2 bg-white border border-gray-300 rounded select-all font-mono">
                  +82 2-6926-1500
                </div>
              </li>
              <li>
                <span className="font-bold text-indigo-700">
                  航班資訊 (大韓航空)：
                </span>
                <div className="mt-1 p-2 bg-white border border-gray-300 rounded font-mono">
                  <div>去程 (TPE-ICN): KE186</div>
                  <div>回程 (ICN-TPE): KE187</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSafetyDetail = () => (
    <div className="p-4 pb-28 font-mono animate-slide-up">
      <button
        onClick={() => setSelectedGuide(null)}
        className="mb-5 flex items-center text-indigo-600 hover:text-pink-500 border-2 border-indigo-900 px-4 py-2 bg-white shadow-[2px_2px_0px_0px_#4338ca] rounded-lg font-bold text-sm"
      >
        <ArrowLeft className="w-5 h-5 mr-2" /> 返回指南列表
      </button>

      <div className="bg-white border-4 border-indigo-900 shadow-[8px_8px_0px_0px_#fbcfe8] rounded-xl overflow-hidden mb-6">
        <div className="bg-orange-100 p-5 border-b-4 border-indigo-900 text-center">
          <h2 className="text-2xl font-black text-indigo-900">
            行李與電力卷軸
          </h2>
          <div className="text-orange-500 text-sm mt-1 font-bold">
            飛安與電壓注意
          </div>
        </div>

        <div className="p-5 space-y-8">
          {/* Power Bank Section */}
          <div>
            <div className="flex items-center mb-3">
              <span className="bg-orange-500 text-white text-sm font-bold px-3 py-1 rounded border border-indigo-900 mr-3 shadow-[2px_2px_0px_0px_#ea580c]">
                警告
              </span>
              <h3 className="font-bold text-indigo-900 text-xl flex items-center">
                <Zap className="w-6 h-6 mr-1 text-yellow-500 fill-yellow-500" />
                行動電源 (Power Bank)
              </h3>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg border-2 border-orange-200 text-sm text-gray-700 font-sans space-y-3 font-medium">
              <p className="font-bold text-red-600 text-base">
                ⚠️ 絕對不可托運！必須隨身攜帶！
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <span className="font-bold">包裝：</span> 需放在
                  <span className="text-indigo-600 font-bold">透明夾鏈袋</span>
                  內。
                </li>
                <li>
                  <span className="font-bold">絕緣：</span> 電極處需使用
                  <span className="text-indigo-600 font-bold">絕緣膠帶</span>
                  黏貼保護。
                </li>
                <li>
                  <span className="font-bold">放置：</span> 登機後置於
                  <span className="text-indigo-600 font-bold">
                    座位前方椅袋
                  </span>
                  ，禁止放上方行李架。
                </li>
                <li>
                  <span className="font-bold">使用：</span> 飛行全程
                  <span className="text-red-600 font-bold">禁止使用</span>
                  或替其充電。
                </li>
              </ul>
              <div className="mt-3 pt-3 border-t border-orange-200">
                <p className="font-bold mb-2">🔋 容量限制 (每人)：</p>
                <ul className="list-none space-y-1 pl-1">
                  <li>
                    ✅ <span className="font-bold">100Wh 以下：</span> 最多 20
                    個。
                  </li>
                  <li>
                    ⚠️ <span className="font-bold">101-160Wh：</span> 最多 2 個
                    (需航空公司申請)。
                  </li>
                  <li>
                    ❌ <span className="font-bold">超過 160Wh：</span>{" "}
                    禁止攜帶。
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Adapter Section */}
          <div>
            <div className="flex items-center mb-3">
              <span className="bg-blue-500 text-white text-sm font-bold px-3 py-1 rounded border border-indigo-900 mr-3 shadow-[2px_2px_0px_0px_#1e40af]">
                裝備
              </span>
              <h3 className="font-bold text-indigo-900 text-xl flex items-center">
                <Plug className="w-6 h-6 mr-1 text-green-500" />
                轉接頭 (Adapter)
              </h3>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200 text-sm text-gray-700 font-sans space-y-3 font-medium">
              <p>
                📍 <span className="font-bold text-blue-600">韓國電壓：</span>{" "}
                220V (台灣為 110V)。
              </p>
              <p>
                📍 <span className="font-bold text-blue-600">插座形狀：</span>{" "}
                兩孔圓形 (Type C / Type F)。
              </p>
              <p>
                ⚡{" "}
                <span className="font-bold text-orange-600">
                  請務必自備轉接頭！
                </span>{" "}
                雖然飯店通常可借，但數量有限。建議攜帶「萬國轉接頭」或專用的「韓國/歐規轉接頭」。
              </p>
              <p>
                ⚠️ <span className="font-bold text-red-600">注意電壓：</span>{" "}
                手機、筆電充電器通常支援 100-240V
                (免變壓)。但吹風機、離子夾等若無變壓功能，直接插會燒壞！
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInventory = () => {
    const progress = getInventoryProgress();

    // 分類顯示邏輯
    const categories = [
      {
        title: "關鍵道具 (KEY ITEMS)",
        color: "text-red-500",
        bg: "bg-red-50",
        border: "border-red-200",
        items: [
          "docs-passport",
          "docs-wowpass",
          "docs-esim",
          "docs-cash",
          "docs-wallet",
          "gadgets-strap",
        ],
      },
      {
        title: "電子裝備 (GADGETS)",
        color: "text-blue-500",
        bg: "bg-blue-50",
        border: "border-blue-200",
        items: [
          "gadgets-phone",
          "gadgets-camera",
          "gadgets-power",
          "gadgets-adapter",
          "gadgets-headphones",
          "gadgets-shaver",
        ],
      },
      {
        title: "生存補給 (SURVIVAL)",
        color: "text-green-500",
        bg: "bg-green-50",
        border: "border-green-200",
        items: [
          "potions-meds",
          "potions-wash",
          "potions-skincare",
          "potions-mask",
          "potions-sleep",
          "potions-laundry",
          "potions-umbrella",
        ],
      },
      {
        title: "外觀裝備 (APPEARANCE)",
        color: "text-purple-500",
        bg: "bg-purple-50",
        border: "border-purple-200",
        items: [
          "gear-clothes",
          "gear-jacket",
          "gear-shoes",
          "gear-hat",
          "potions-accessories",
        ],
      },
    ];

    return (
      <div className="p-4 pb-28 space-y-6 font-mono animate-slide-up">
        <div className="flex flex-col items-center justify-center bg-white border-b-4 border-pink-200 p-5 rounded-xl text-center">
          <Backpack className="w-10 h-10 mb-2 text-indigo-500" />
          <h2 className="text-2xl font-bold text-indigo-900">裝備進度</h2>
          <div className="w-full mt-3 bg-gray-200 rounded-full h-4 border-2 border-indigo-900 overflow-hidden relative">
            <div
              className="bg-green-400 h-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-indigo-900">
              LOADOUT {progress}%
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className={`border-4 border-indigo-900 rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_#bfdbfe] ${cat.bg}`}
            >
              <div
                className={`p-2 border-b-2 border-indigo-900 font-bold text-sm ${cat.color} bg-white flex justify-between items-center`}
              >
                <span>{cat.title}</span>
                <span className="text-xs px-2 py-0.5 bg-indigo-100 rounded text-indigo-800">
                  {cat.items.filter((id) => inventoryItems[id].checked).length}/
                  {cat.items.length}
                </span>
              </div>
              <div className="p-2">
                {cat.items.map((itemId) => {
                  const item = inventoryItems[itemId];
                  return (
                    <div
                      key={itemId}
                      onClick={() => toggleInventory(itemId)}
                      className="flex items-center p-3 cursor-pointer hover:bg-white/50 rounded-lg transition-colors group"
                    >
                      <div
                        className={`w-6 h-6 border-2 border-indigo-900 rounded mr-3 flex items-center justify-center transition-all ${
                          item.checked
                            ? "bg-green-400 shadow-none"
                            : "bg-white shadow-[2px_2px_0px_0px_#ccc]"
                        }`}
                      >
                        {item.checked && (
                          <CheckCircle className="w-4 h-4 text-indigo-900" />
                        )}
                      </div>
                      <span
                        className={`font-bold text-sm transition-all ${
                          item.checked
                            ? "text-gray-400 line-through"
                            : "text-indigo-900"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-xs text-gray-400 font-bold mt-4">
          * 點擊項目以確認裝備 (Check items to pack)
        </div>
      </div>
    );
  };

  // 通用指南詳情頁 (適用於 Wowpass, T-Money 等)
  const renderCommonGuideDetail = (item) => (
    <div className="p-4 pb-28 font-mono animate-slide-up">
      <button
        onClick={() => setSelectedGuide(null)}
        className="mb-5 flex items-center text-indigo-600 hover:text-pink-500 border-2 border-indigo-900 px-4 py-2 bg-white shadow-[2px_2px_0px_0px_#4338ca] rounded-lg font-bold text-sm"
      >
        <ArrowLeft className="w-5 h-5 mr-2" /> 返回指南列表
      </button>

      <div className="bg-white border-4 border-indigo-900 shadow-[8px_8px_0px_0px_#bfdbfe] rounded-xl overflow-hidden mb-6">
        <div className="bg-blue-100 p-5 border-b-4 border-indigo-900 text-center">
          <div className="flex justify-center mb-3">
            <div className="p-4 bg-white rounded-full border-4 border-indigo-900 shadow-[2px_2px_0px_0px_#4338ca]">
              {item.id === "wowpass" ? (
                <CreditCard className="w-8 h-8 text-green-600" />
              ) : item.id === "map" ? (
                <MapIcon className="w-8 h-8 text-blue-600" />
              ) : item.id === "tmoney" ? (
                <CreditCard className="w-8 h-8 text-indigo-600" />
              ) : (
                <Info className="w-8 h-8 text-indigo-900" />
              )}
            </div>
          </div>
          <h2 className="text-2xl font-black text-indigo-900">{item.title}</h2>
          <div className="text-blue-600 text-sm mt-1 font-bold">
            ITEM DETAIL
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200 text-gray-700 font-sans font-medium text-lg leading-relaxed">
            {item.desc}
          </div>

          {item.apps && (
            <div>
              <h3 className="font-bold text-indigo-900 mb-3 border-b border-indigo-100 pb-2">
                下載 APP (Download)
              </h3>
              <div className="grid gap-3">
                <a
                  href={item.apps.android}
                  target="_blank"
                  className="flex items-center justify-center p-3 bg-green-100 hover:bg-green-200 text-green-800 font-bold rounded-lg border-2 border-green-300"
                >
                  <Phone className="w-5 h-5 mr-2" /> Android 下載
                </a>
                <a
                  href={item.apps.ios}
                  target="_blank"
                  className="flex items-center justify-center p-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-lg border-2 border-gray-300"
                >
                  <Tablet className="w-5 h-5 mr-2" /> iOS 下載
                </a>
              </div>
            </div>
          )}

          {!item.apps && (
            <div className="text-center text-gray-400 text-sm font-bold">
              * 此項目無須下載 APP 或 為實體卡片
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderGuideList = () => {
    // Separate guides
    const criticalGuides = guideInfo.filter((item) =>
      ["arrival", "safety"].includes(item.id)
    );
    const toolGuides = guideInfo.filter(
      (item) => !["arrival", "safety"].includes(item.id)
    );

    // 安全的計算匯率函式
    const calculateTWD = (krw) => {
      if (!krw) return 0;
      const result = Math.round(parseFloat(krw) / exchangeRate);
      return isNaN(result) ? 0 : result.toLocaleString();
    };

    return (
      <div className="p-4 pb-28 space-y-6 font-mono">
        <div className="flex items-center justify-center bg-white border-b-4 border-pink-200 p-5 rounded-xl">
          <Info className="w-8 h-8 mr-3 text-blue-400" />
          <h2 className="text-2xl font-bold text-indigo-900">冒險者指南</h2>
        </div>

        {/* 匯率換算器 - 修復版 */}
        <PixelCard className="bg-yellow-50">
          <div className="flex items-center text-indigo-900 font-bold mb-3 border-b-2 border-indigo-900 pb-2 justify-between">
            <div className="flex items-center">
              <Calculator className="w-5 h-5 mr-2" />
              課金計算機 (KRW {">"} TWD)
            </div>
            <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-indigo-900 text-indigo-400">
              1 : {exchangeRate.toFixed(2)}
            </span>
          </div>
          <div className="flex gap-2 items-center mb-2">
            <input
              type="number"
              inputMode="decimal"
              placeholder="₩ 輸入韓元金額"
              value={currencyInput}
              onChange={(e) => setCurrencyInput(e.target.value)}
              className="w-full p-2 border-2 border-indigo-900 rounded font-sans text-lg bg-white placeholder-gray-300 text-indigo-900"
            />
          </div>
          <div className="bg-white p-3 rounded border-2 border-indigo-900 font-bold text-center text-gray-500 shadow-sm mb-3">
            約 NT${" "}
            <span className="text-3xl text-pink-500 ml-2 font-black tracking-wider">
              {calculateTWD(currencyInput)}
            </span>
          </div>

          <div className="text-center">
            <div className="text-[10px] text-gray-400 font-bold">
              * 自動更新匯率 (Bank Rate)
            </div>
            <div className="text-xs text-red-500 font-black mt-2 animate-pulse">
              ⚠️ 韓國是免稅，不是免費！
            </div>
          </div>
        </PixelCard>

        {/* Critical Section */}
        <div>
          <h3 className="text-red-500 font-black text-lg mb-3 flex items-center animate-pulse">
            <AlertTriangle className="w-5 h-5 mr-2" />
            系統重要公告 (SYSTEM ALERTS)
          </h3>
          <div className="space-y-4">
            {criticalGuides.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedGuide(item)}
                className={`border-4 border-indigo-900 p-4 rounded-xl shadow-[4px_4px_0px_0px_#bfdbfe] cursor-pointer active:translate-y-1 transition-all flex items-center justify-between ${
                  item.id === "arrival" ? "bg-blue-100" : "bg-orange-100"
                }`}
              >
                <div className="flex items-center">
                  <div className="bg-white p-2 rounded-lg border-2 border-indigo-900 mr-3">
                    {item.id === "arrival" ? (
                      <FileText className="w-6 h-6 text-blue-600" />
                    ) : (
                      <Zap className="w-6 h-6 text-orange-600" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-indigo-900 text-lg">
                      {item.title}
                    </h4>
                    <div className="text-xs font-bold text-indigo-600 bg-white/50 px-2 py-0.5 rounded inline-block mt-1 border border-indigo-900/10">
                      MUST READ
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-indigo-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Tools Section */}
        <div>
          <h3 className="text-indigo-900 font-bold text-lg mb-3 flex items-center">
            <Backpack className="w-5 h-5 mr-2" />
            實用道具 (TOOLS)
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {toolGuides.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedGuide(item)}
                className="bg-white border-4 border-indigo-900 p-4 rounded-xl shadow-[4px_4px_0px_0px_#bfdbfe] flex flex-col items-center justify-center text-center relative overflow-hidden group transition-all active:scale-95 cursor-pointer hover:bg-blue-50 h-40"
              >
                {/* Icon Badge */}
                <div className="mb-3 group-hover:scale-110 transition-transform">
                  {item.id === "wowpass" ? (
                    <CreditCard className="w-10 h-10 text-green-600" />
                  ) : item.id === "tmoney" ? (
                    <CreditCard className="w-10 h-10 text-indigo-600" />
                  ) : item.id === "map" ? (
                    <MapIcon className="w-10 h-10 text-blue-600" />
                  ) : (
                    <Info className="w-10 h-10 text-blue-500" />
                  )}
                </div>

                <h3 className="font-bold text-indigo-900 text-lg mb-1 leading-tight">
                  {item.title}
                </h3>

                <div className="mt-2 text-xs font-bold text-white bg-indigo-900 px-3 py-1 rounded-full">
                  TAP FOR INFO
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // 統一的 Guide 渲染入口
  const renderGuide = () => {
    if (!selectedGuide) return renderGuideList();
    if (selectedGuide.id === "arrival") return renderArrivalCardDetail();
    if (selectedGuide.id === "safety") return renderSafetyDetail();
    return renderCommonGuideDetail(selectedGuide);
  };

  return (
    <div className="min-h-screen bg-pink-50 text-indigo-900 font-mono pointer-events-none">
      <div className="max-w-md mx-auto min-h-screen relative bg-pink-50 border-x-4 border-indigo-900 pointer-events-auto z-10">
        {currentView === "login" && renderLogin()}
        {currentView === "cover" && renderCover()}
        {currentView === "quests" && !selectedDay && renderQuestList()}
        {currentView === "quests" && selectedDay && renderDayDetail()}
        {/* Guide View 現在統一由 renderGuide 處理 */}
        {currentView === "guide" && renderGuide()}
        {currentView === "hotel" && renderHotel()}
        {currentView === "inventory" && renderInventory()}

        {showEasterEgg && renderHiddenEnding()}
        {/* showTaxiModal 已移除 */}

        {/* Bottom Navigation */}
        {currentView !== "login" && currentView !== "cover" && (
          <div className="fixed bottom-0 w-full max-w-md bg-white border-t-4 border-indigo-900 flex p-2 gap-1 z-40 shadow-lg rounded-t-xl overflow-x-auto">
            <PixelButton
              onClick={() => {
                setCurrentView("quests");
                setSelectedDay(null);
              }}
              active={currentView === "quests"}
              colorClass="bg-blue-400"
            >
              <MapIcon className="w-6 h-6 mb-1" />
              <span className="text-xs font-bold">QUESTS</span>
            </PixelButton>
            <PixelButton
              onClick={() => setCurrentView("hotel")}
              active={currentView === "hotel"}
              colorClass="bg-orange-400"
            >
              <Hotel className="w-6 h-6 mb-1" />
              <span className="text-xs font-bold">SAVE</span>
            </PixelButton>
            {/* 新增 Inventory 按鈕 */}
            <PixelButton
              onClick={() => setCurrentView("inventory")}
              active={currentView === "inventory"}
              colorClass="bg-red-400"
            >
              <Backpack className="w-6 h-6 mb-1" />
              <span className="text-xs font-bold">BAG</span>
            </PixelButton>
            <PixelButton
              onClick={() => {
                setCurrentView("guide");
                setSelectedGuide(null); // 重置選中的指南項目
              }}
              active={currentView === "guide"}
              colorClass="bg-green-400"
            >
              <Info className="w-6 h-6 mb-1" />
              <span className="text-xs font-bold">GUIDE</span>
            </PixelButton>
            <PixelButton
              onClick={() => setCurrentView("cover")}
              colorClass="bg-purple-400"
            >
              <Users className="w-6 h-6 mb-1" />
              <span className="text-xs font-bold">PARTY</span>
            </PixelButton>
          </div>
        )}
      </div>
    </div>
  );
}
