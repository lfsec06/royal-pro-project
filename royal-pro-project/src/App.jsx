import { useState, useEffect, useRef } from "react";

// ============================================================
// DESIGN SYSTEM - Royal Pro Agency
// Navy #1B2A5C | Sky Blue #7DB9E8 | White #FFFFFF | Gold #C9A84C
// ============================================================

const COLORS = {
  navy: "#1B2A5C",
  navyDark: "#0F1A3A",
  navyLight: "#243570",
  skyBlue: "#7DB9E8",
  skyLight: "#A8D1F0",
  gold: "#C9A84C",
  goldLight: "#E8C97A",
  white: "#FFFFFF",
  offWhite: "#F4F6FA",
  gray: "#8892A4",
  grayLight: "#E8ECF4",
  dark: "#0A1020",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@300;400;500;600;700;800;900&family=Barlow+Condensed:wght@400;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  
  html { scroll-behavior: smooth; }
  
  body {
    font-family: 'Barlow', sans-serif;
    background: ${COLORS.dark};
    color: ${COLORS.white};
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${COLORS.navyDark}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.skyBlue}; border-radius: 3px; }

  /* Animations */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideLeft {
    from { opacity: 0; transform: translateX(40px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }
  @keyframes countUp {
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes lineGrow {
    from { width: 0; }
    to { width: 100%; }
  }
  @keyframes rotateIn {
    from { opacity: 0; transform: rotate(-10deg) scale(0.9); }
    to { opacity: 1; transform: rotate(0) scale(1); }
  }

  .animate-fade-up { animation: fadeUp 0.7s ease forwards; }
  .animate-fade-in { animation: fadeIn 0.6s ease forwards; }
  .animate-slide-left { animation: slideLeft 0.7s ease forwards; }
  .animate-float { animation: float 3s ease-in-out infinite; }
  .animate-count { animation: countUp 0.8s ease forwards; }

  /* Field pattern background */
  .field-pattern {
    background-image: 
      repeating-linear-gradient(
        0deg,
        transparent,
        transparent 60px,
        rgba(255,255,255,0.02) 60px,
        rgba(255,255,255,0.02) 61px
      ),
      repeating-linear-gradient(
        90deg,
        transparent,
        transparent 60px,
        rgba(255,255,255,0.02) 60px,
        rgba(255,255,255,0.02) 61px
      );
  }

  /* Glassmorphism */
  .glass {
    background: rgba(27, 42, 92, 0.4);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(125, 185, 232, 0.15);
  }
  .glass-dark {
    background: rgba(10, 16, 32, 0.6);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(125, 185, 232, 0.1);
  }

  /* Premium button */
  .btn-primary {
    background: linear-gradient(135deg, ${COLORS.skyBlue}, ${COLORS.navy});
    color: white;
    border: none;
    padding: 14px 32px;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 15px;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(125, 185, 232, 0.4);
  }
  .btn-outline {
    background: transparent;
    color: white;
    border: 1px solid rgba(125, 185, 232, 0.5);
    padding: 13px 32px;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 15px;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
  }
  .btn-outline:hover {
    background: rgba(125, 185, 232, 0.1);
    border-color: ${COLORS.skyBlue};
  }
  .btn-gold {
    background: linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight});
    color: ${COLORS.navyDark};
    border: none;
    padding: 14px 32px;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 15px;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
  }
  .btn-gold:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(201, 168, 76, 0.5);
  }

  /* Nav */
  .nav-link {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 600;
    font-size: 14px;
    letter-spacing: 2px;
    text-transform: uppercase;
    transition: color 0.3s;
    cursor: pointer;
    padding: 8px 0;
    position: relative;
  }
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: ${COLORS.skyBlue};
    transition: width 0.3s;
  }
  .nav-link:hover { color: white; }
  .nav-link:hover::after { width: 100%; }
  .nav-link.active { color: ${COLORS.skyBlue}; }
  .nav-link.active::after { width: 100%; }

  /* Cards */
  .player-card {
    background: linear-gradient(135deg, rgba(27,42,92,0.8), rgba(10,16,32,0.9));
    border: 1px solid rgba(125, 185, 232, 0.15);
    transition: all 0.4s ease;
    overflow: hidden;
    position: relative;
  }
  .player-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, ${COLORS.skyBlue}, ${COLORS.navy}, ${COLORS.gold});
    opacity: 0;
    transition: opacity 0.3s;
  }
  .player-card:hover { 
    transform: translateY(-6px);
    border-color: rgba(125, 185, 232, 0.4);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4);
  }
  .player-card:hover::before { opacity: 1; }

  /* Sidebar */
  .sidebar-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.25s;
    color: rgba(255,255,255,0.6);
    font-family: 'Barlow', sans-serif;
    font-weight: 500;
    font-size: 14px;
    text-decoration: none;
    border: 1px solid transparent;
  }
  .sidebar-item:hover {
    background: rgba(125, 185, 232, 0.1);
    color: white;
    border-color: rgba(125, 185, 232, 0.2);
  }
  .sidebar-item.active {
    background: linear-gradient(135deg, rgba(27,42,92,0.8), rgba(125,185,232,0.1));
    color: ${COLORS.skyBlue};
    border-color: rgba(125, 185, 232, 0.3);
  }

  /* Table */
  .data-table { width: 100%; border-collapse: collapse; }
  .data-table th {
    background: rgba(27, 42, 92, 0.5);
    color: ${COLORS.skyBlue};
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 14px 16px;
    text-align: left;
    border-bottom: 1px solid rgba(125, 185, 232, 0.15);
  }
  .data-table td {
    padding: 14px 16px;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    font-size: 14px;
    color: rgba(255,255,255,0.85);
    vertical-align: middle;
  }
  .data-table tr:hover td { background: rgba(125, 185, 232, 0.05); }

  /* Badge */
  .badge {
    padding: 4px 10px;
    border-radius: 4px;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
  }
  .badge-blue { background: rgba(125, 185, 232, 0.15); color: ${COLORS.skyBlue}; border: 1px solid rgba(125,185,232,0.3); }
  .badge-gold { background: rgba(201, 168, 76, 0.15); color: ${COLORS.goldLight}; border: 1px solid rgba(201,168,76,0.3); }
  .badge-green { background: rgba(52, 211, 153, 0.15); color: #34D399; border: 1px solid rgba(52,211,153,0.3); }
  .badge-red { background: rgba(239, 68, 68, 0.15); color: #EF4444; border: 1px solid rgba(239,68,68,0.3); }
  .badge-purple { background: rgba(167, 139, 250, 0.15); color: #A78BFA; border: 1px solid rgba(167,139,250,0.3); }

  /* Input */
  .input-field {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(125, 185, 232, 0.2);
    color: white;
    padding: 12px 16px;
    font-family: 'Barlow', sans-serif;
    font-size: 14px;
    border-radius: 8px;
    outline: none;
    transition: all 0.3s;
    width: 100%;
  }
  .input-field::placeholder { color: rgba(255,255,255,0.3); }
  .input-field:focus {
    border-color: ${COLORS.skyBlue};
    background: rgba(125, 185, 232, 0.05);
    box-shadow: 0 0 0 3px rgba(125, 185, 232, 0.1);
  }

  /* Section heading */
  .section-tag {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: ${COLORS.skyBlue};
  }
  .section-title {
    font-family: 'Bebas Neue', cursive;
    font-size: clamp(36px, 5vw, 64px);
    line-height: 1;
    color: white;
    letter-spacing: 2px;
  }
  .section-title span { color: ${COLORS.skyBlue}; }

  /* Divider */
  .divider {
    width: 60px;
    height: 3px;
    background: linear-gradient(90deg, ${COLORS.skyBlue}, ${COLORS.navy});
  }

  /* Star rating */
  .star { color: ${COLORS.gold}; font-size: 14px; }

  /* Progress bar */
  .progress-bar {
    height: 6px;
    background: rgba(255,255,255,0.1);
    border-radius: 3px;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    border-radius: 3px;
    background: linear-gradient(90deg, ${COLORS.skyBlue}, ${COLORS.navyLight});
    transition: width 1s ease;
  }

  /* KPI Card */
  .kpi-card {
    background: linear-gradient(135deg, rgba(27,42,92,0.6), rgba(10,16,32,0.8));
    border: 1px solid rgba(125, 185, 232, 0.15);
    border-radius: 12px;
    padding: 24px;
    position: relative;
    overflow: hidden;
    transition: all 0.3s;
  }
  .kpi-card:hover { border-color: rgba(125, 185, 232, 0.4); transform: translateY(-2px); }
  .kpi-card::after {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 80px; height: 80px;
    background: radial-gradient(circle, rgba(125,185,232,0.1), transparent);
    border-radius: 50%;
  }

  /* Tooltip */
  .tooltip-wrapper { position: relative; }
  .tooltip-wrapper:hover .tooltip { opacity: 1; visibility: visible; transform: translateY(-4px); }
  .tooltip {
    position: absolute;
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(0);
    background: ${COLORS.navyDark};
    color: white;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 12px;
    white-space: nowrap;
    opacity: 0;
    visibility: hidden;
    transition: all 0.2s;
    border: 1px solid rgba(125,185,232,0.2);
    margin-bottom: 8px;
    pointer-events: none;
    z-index: 1000;
  }

  /* Mobile responsive */
  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
    .mobile-full { width: 100% !important; }
  }
  @media (min-width: 769px) {
    .hide-desktop { display: none !important; }
  }

  /* Scrollable container */
  .scroll-x { overflow-x: auto; }
  .scroll-x::-webkit-scrollbar { height: 4px; }

  /* Notification dot */
  .notif-dot {
    width: 8px; height: 8px;
    background: #EF4444;
    border-radius: 50%;
    position: absolute;
    top: -2px; right: -2px;
  }

  /* Avatar */
  .avatar {
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid rgba(125, 185, 232, 0.3);
  }

  /* Flag */
  .flag { font-size: 18px; }

  /* Loading spinner */
  .spinner {
    width: 40px; height: 40px;
    border: 3px solid rgba(125, 185, 232, 0.2);
    border-top-color: ${COLORS.skyBlue};
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto;
  }

  /* Hero overlay */
  .hero-overlay {
    background: linear-gradient(
      135deg,
      rgba(10, 16, 32, 0.95) 0%,
      rgba(27, 42, 92, 0.8) 50%,
      rgba(10, 16, 32, 0.9) 100%
    );
  }
  
  /* Diagonal section */
  .diagonal-top {
    clip-path: polygon(0 5%, 100% 0%, 100% 100%, 0% 100%);
    margin-top: -3%;
    padding-top: 5%;
  }
  .diagonal-bottom {
    clip-path: polygon(0 0%, 100% 0%, 100% 95%, 0% 100%);
    padding-bottom: 5%;
  }

  /* Number highlight */
  .number-big {
    font-family: 'Bebas Neue', cursive;
    color: ${COLORS.skyBlue};
    line-height: 1;
  }

  /* Icon circle */
  .icon-circle {
    width: 48px; height: 48px;
    border-radius: 50%;
    background: rgba(125, 185, 232, 0.1);
    border: 1px solid rgba(125, 185, 232, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }

  /* Timeline */
  .timeline-item { position: relative; padding-left: 24px; }
  .timeline-item::before {
    content: '';
    position: absolute;
    left: 0; top: 8px;
    width: 10px; height: 10px;
    border-radius: 50%;
    background: ${COLORS.skyBlue};
  }
  .timeline-item::after {
    content: '';
    position: absolute;
    left: 4px; top: 18px;
    width: 2px;
    height: calc(100% + 16px);
    background: rgba(125, 185, 232, 0.2);
  }
  .timeline-item:last-child::after { display: none; }

  /* Select */
  select.input-field { cursor: pointer; }
  select.input-field option { background: ${COLORS.navyDark}; }

  /* Hamburger */
  .hamburger { display: flex; flex-direction: column; gap: 5px; cursor: pointer; }
  .hamburger span {
    display: block; width: 24px; height: 2px;
    background: white; transition: all 0.3s;
  }
`;

// ============================================================
// DUMMY DATA
// ============================================================

const PLAYERS = [
  { id: 1, name: "Lucas Ferreira", nickname: "Luquinha", position: "Attacking Midfielder", club: "Flamengo", country: "Brazil", flag: "🇧🇷", age: 22, marketValue: "€4.5M", contract: "Dec 2025", status: "Active", rating: 85, potential: 91, foot: "Right", height: "175cm", weight: "70kg", photo: "LF", tags: ["Prospect", "High Potential"], salary: "€18K/mo", agentStatus: "Exclusive" },
  { id: 2, name: "Diego Montoya", nickname: "El Diablo", position: "Central Defender", club: "América de Cali", country: "Colombia", flag: "🇨🇴", age: 25, marketValue: "€2.8M", contract: "Jun 2026", status: "Negotiating", rating: 79, potential: 82, foot: "Left", height: "188cm", weight: "85kg", photo: "DM", tags: ["Transfer Target"], salary: "€9K/mo", agentStatus: "Exclusive" },
  { id: 3, name: "Mateo Alves", nickname: "Teo", position: "Striker", club: "Nacional", country: "Uruguay", flag: "🇺🇾", age: 19, marketValue: "€1.2M", contract: "Dec 2024", status: "Prospect", rating: 74, potential: 88, foot: "Right", height: "183cm", weight: "78kg", photo: "MA", tags: ["Young Talent", "Urgent"], salary: "€5K/mo", agentStatus: "Non-exclusive" },
  { id: 4, name: "André Costa", nickname: "Dré", position: "Right Back", club: "Benfica B", country: "Portugal", flag: "🇵🇹", age: 21, marketValue: "€3.1M", contract: "Jun 2026", status: "Active", rating: 80, potential: 86, foot: "Right", height: "179cm", weight: "73kg", photo: "AC", tags: ["EU Passport", "Prospect"], salary: "€12K/mo", agentStatus: "Exclusive" },
  { id: 5, name: "Kevin Owusu", nickname: "K-Flow", position: "Winger", club: "Anderlecht", country: "Ghana", flag: "🇬🇭", age: 23, marketValue: "€5.8M", contract: "Jun 2025", status: "Transfer", rating: 83, potential: 87, foot: "Right", height: "177cm", weight: "72kg", photo: "KO", tags: ["Hot", "EU Target"], salary: "€22K/mo", agentStatus: "Exclusive" },
  { id: 6, name: "Rafael Suárez", nickname: "Rafa", position: "Central Midfielder", club: "Unaffiliated", country: "Argentina", flag: "🇦🇷", age: 27, marketValue: "€1.8M", contract: "Free Agent", status: "Free Agent", rating: 77, potential: 78, foot: "Both", height: "181cm", weight: "76kg", photo: "RS", tags: ["Free Agent", "Available"], salary: "—", agentStatus: "Exclusive" },
];

const CLUBS = [
  { id: 1, name: "Fluminense FC", country: "Brazil", flag: "🇧🇷", league: "Brasileirão Série A", contact: "Roberto Sena", title: "Sporting Director", email: "rsena@fluminense.com", phone: "+55 21 99999-0001", relationship: 4, lastContact: "3 days ago", nextFollowUp: "May 15", interest: "Striker, Winger" },
  { id: 2, name: "Sporting CP", country: "Portugal", flag: "🇵🇹", league: "Primeira Liga", contact: "Miguel Ferreira", title: "Head Scout", email: "mferreira@sporting.pt", phone: "+351 21 999 0001", relationship: 5, lastContact: "1 day ago", nextFollowUp: "May 12", interest: "RB, LB, CM" },
  { id: 3, name: "Club Brugge", country: "Belgium", flag: "🇧🇪", league: "Pro League", contact: "Jan De Backer", title: "Technical Director", email: "jdbacker@clubbrugge.be", phone: "+32 50 999 001", relationship: 3, lastContact: "1 week ago", nextFollowUp: "May 18", interest: "Striker, CAM" },
  { id: 4, name: "FC Midtjylland", country: "Denmark", flag: "🇩🇰", league: "Superligaen", contact: "Rasmus Berg", title: "Director of Football", email: "rberg@fcm.dk", phone: "+45 99 99 00 01", relationship: 4, lastContact: "2 days ago", nextFollowUp: "May 13", interest: "Winger, Striker" },
  { id: 5, name: "Santos FC", country: "Brazil", flag: "🇧🇷", league: "Brasileirão Série B", contact: "Carlos Lima", title: "VP Football", email: "clima@santosfc.com", phone: "+55 13 99999-0001", relationship: 2, lastContact: "3 weeks ago", nextFollowUp: "May 20", interest: "GK, CB" },
];

const TASKS = [
  { id: 1, title: "Call Sporting CP — André Costa transfer", due: "Today 14:00", priority: "High", status: "Pending", player: "André Costa", type: "Call" },
  { id: 2, title: "Send contract renewal proposal — Lucas Ferreira", due: "Tomorrow 10:00", priority: "High", status: "Pending", player: "Lucas Ferreira", type: "Document" },
  { id: 3, title: "Scouting report — Mateo Alves vs. Nacional", due: "May 13", priority: "Medium", status: "Pending", player: "Mateo Alves", type: "Report" },
  { id: 4, title: "Follow up Club Brugge offer — Kevin Owusu", due: "May 12 09:00", priority: "High", status: "In Progress", player: "Kevin Owusu", type: "Email" },
  { id: 5, title: "Medical clearance docs — Diego Montoya", due: "May 14", priority: "Medium", status: "Pending", player: "Diego Montoya", type: "Document" },
  { id: 6, title: "WhatsApp — Rafael Suárez availability check", due: "Today 17:00", priority: "Low", status: "Pending", player: "Rafael Suárez", type: "Message" },
];

const SCOUTING = [
  { id: 1, player: "Mateo Alves", match: "Nacional vs Peñarol", date: "May 8, 2026", scout: "Carlos Mendes", technical: 82, physical: 79, mental: 74, overall: 78, verdict: "Recommend", notes: "Outstanding in the final third. Quick turns, aggressive pressing. Needs work on aerial duels." },
  { id: 2, player: "Bruno Teixeira", match: "Fluminense B vs Botafogo B", date: "May 5, 2026", scout: "Ana Lima", technical: 77, physical: 85, mental: 80, overall: 80, verdict: "Monitor", notes: "Physical powerhouse. Good in defensive transitions. Decision-making in tight spaces needs improvement." },
  { id: 3, player: "Kevin Owusu", match: "Anderlecht vs Gent", date: "May 3, 2026", scout: "James Okafor", technical: 86, physical: 80, mental: 82, overall: 83, verdict: "Recommend", notes: "Elite dribbling and pace. Consistent performance level. Top target for summer window." },
];

const NEWS = [
  { id: 1, title: "Kevin Owusu Draws Interest from Bundesliga Giants", date: "May 9, 2026", category: "Transfer", excerpt: "Belgian Pro League standout Kevin Owusu has attracted attention from three Bundesliga clubs, with formal offers expected by the end of the month.", image: "⚽" },
  { id: 2, title: "André Costa: 'Sporting CP Is My Dream Club'", date: "May 7, 2026", category: "Interview", excerpt: "Royal Pro Agency client André Costa opens up about his ambitions to represent Portugal and his admiration for Sporting CP's academy philosophy.", image: "🏆" },
  { id: 3, title: "Agency Expands Global Network with Nordic Partnerships", date: "May 4, 2026", category: "Agency News", excerpt: "Royal Pro Agency signs partnership agreements with top scouts in Scandinavia, expanding its reach into Denmark, Sweden, and Norway.", image: "🌍" },
];

// ============================================================
// ICON COMPONENTS
// ============================================================

const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    home: "🏠", players: "👤", clubs: "🏟️", scouting: "🔍", tasks: "✅",
    files: "📁", analytics: "📊", settings: "⚙️", logout: "🚪", menu: "☰",
    close: "✕", search: "🔍", star: "⭐", heart: "❤️", plus: "＋",
    arrow: "→", check: "✓", edit: "✏️", trash: "🗑️", eye: "👁️",
    flag: "🚩", mail: "✉️", phone: "📞", whatsapp: "💬", calendar: "📅",
    document: "📄", video: "🎥", chart: "📈", shield: "🛡️", football: "⚽",
    trophy: "🏆", globe: "🌍", user: "👤", lock: "🔒", bell: "🔔",
    filter: "⚡", sort: "↕️", download: "⬇️", upload: "⬆️", link: "🔗",
    clock: "⏰", fire: "🔥", bolt: "⚡", diamond: "💎", crown: "👑",
    map: "🗺️", news: "📰", service: "🎯", about: "ℹ️", contact: "📲",
    instagram: "📷", linkedin: "💼", twitter: "🐦",
  };
  return <span style={{ fontSize: size, lineHeight: 1 }}>{icons[name] || "•"}</span>;
};

// RP Logo SVG
const RPLogo = ({ size = 40, white = true }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div style={{
      width: size, height: size,
      background: white ? "white" : COLORS.navy,
      borderRadius: 8,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Bebas Neue', cursive",
      fontSize: size * 0.45,
      color: white ? COLORS.navy : "white",
      fontWeight: 900,
      letterSpacing: 1,
      flexShrink: 0,
    }}>RP</div>
    <div>
      <div style={{
        fontFamily: "'Bebas Neue', cursive",
        fontSize: size * 0.42,
        color: white ? "white" : COLORS.navy,
        letterSpacing: 2,
        lineHeight: 1,
      }}>ROYAL PRO</div>
      <div style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: size * 0.22,
        color: white ? COLORS.skyBlue : COLORS.navyLight,
        letterSpacing: 4,
        lineHeight: 1,
      }}>AGENCY</div>
    </div>
  </div>
);

// ============================================================
// LOGIN PAGE
// ============================================================
const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("admin@royalpro.com");
  const [password, setPassword] = useState("••••••••");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("Admin");

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(role); }, 1200);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.navyDark} 50%, ${COLORS.dark} 100%)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    }} className="field-pattern">
      {/* Background decorations */}
      <div style={{
        position: "absolute", width: 600, height: 600,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(27,42,92,0.4), transparent)`,
        top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        animation: "float 6s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", top: 40, right: 80,
        fontFamily: "'Bebas Neue', cursive",
        fontSize: 200,
        color: "rgba(255,255,255,0.02)",
        letterSpacing: 10,
        userSelect: "none",
      }}>RP</div>

      <div style={{
        width: "100%", maxWidth: 440,
        padding: 20,
        position: "relative", zIndex: 1,
        animation: "fadeUp 0.7s ease forwards",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <RPLogo size={48} />
          <div style={{
            marginTop: 16,
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 12,
            letterSpacing: 4,
            color: COLORS.gray,
            textTransform: "uppercase",
          }}>Internal Management System</div>
        </div>

        {/* Card */}
        <div className="glass" style={{ borderRadius: 16, padding: 40 }}>
          <div style={{ marginBottom: 32 }}>
            <div style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: 32,
              letterSpacing: 2,
              marginBottom: 6,
            }}>SECURE ACCESS</div>
            <div style={{ color: COLORS.gray, fontSize: 14 }}>Sign in to your agency dashboard</div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 12, letterSpacing: 2, color: COLORS.skyBlue, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>Email</label>
            <input className="input-field" value={email} onChange={e => setEmail(e.target.value)} type="email" />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 12, letterSpacing: 2, color: COLORS.skyBlue, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>Password</label>
            <input className="input-field" value={password} onChange={e => setPassword(e.target.value)} type="password" />
          </div>

          <div style={{ marginBottom: 28 }}>
            <label style={{ display: "block", fontSize: 12, letterSpacing: 2, color: COLORS.skyBlue, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>Role</label>
            <select className="input-field" value={role} onChange={e => setRole(e.target.value)}>
              <option>Admin</option>
              <option>Agent</option>
              <option>Scout</option>
            </select>
          </div>

          <button className="btn-primary" onClick={handleLogin} style={{ width: "100%", justifyContent: "center", display: "flex", alignItems: "center", gap: 8 }}>
            {loading ? <div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : "ACCESS PLATFORM"}
          </button>

          <div style={{ textAlign: "center", marginTop: 20 }}>
            <span style={{ color: COLORS.skyBlue, fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>Forgot password?</span>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 24, color: COLORS.gray, fontSize: 12 }}>
          Protected by Royal Pro Security System
        </div>
      </div>
    </div>
  );
};

// ============================================================
// PUBLIC WEBSITE — NAVBAR
// ============================================================
const PublicNav = ({ activePage, setActivePage, onLoginClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navItems = [
    { label: "Home", key: "home" }, { label: "About", key: "about" },
    { label: "Players", key: "public-players" }, { label: "Services", key: "services" },
    { label: "News", key: "news" }, { label: "Contact", key: "contact" },
  ];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? "12px 40px" : "20px 40px",
        background: scrolled ? "rgba(10,16,32,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(125,185,232,0.1)" : "none",
        transition: "all 0.4s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ cursor: "pointer" }} onClick={() => setActivePage("home")}>
          <RPLogo size={36} />
        </div>
        <div className="hide-mobile" style={{ display: "flex", gap: 36 }}>
          {navItems.map(item => (
            <span key={item.key} className={`nav-link ${activePage === item.key ? "active" : ""}`} onClick={() => setActivePage(item.key)}>
              {item.label}
            </span>
          ))}
        </div>
        <div className="hide-mobile" style={{ display: "flex", gap: 12 }}>
          <button className="btn-outline" style={{ padding: "10px 24px", fontSize: 13 }} onClick={onLoginClick}>LOGIN</button>
        </div>
        <div className="hide-desktop hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          background: COLORS.dark, zIndex: 999,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 32,
          animation: "fadeIn 0.3s ease",
        }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 24, right: 24, background: "none", border: "none", color: "white", fontSize: 24, cursor: "pointer" }}>✕</button>
          <RPLogo size={48} />
          {navItems.map(item => (
            <span key={item.key} style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 32, letterSpacing: 3, cursor: "pointer", color: activePage === item.key ? COLORS.skyBlue : "white" }}
              onClick={() => { setActivePage(item.key); setMenuOpen(false); }}>
              {item.label}
            </span>
          ))}
          <button className="btn-primary" onClick={() => { onLoginClick(); setMenuOpen(false); }}>LOGIN</button>
        </div>
      )}
    </>
  );
};

// ============================================================
// PUBLIC — HOME PAGE
// ============================================================
const HomePage = ({ setActivePage }) => {
  const stats = [
    { value: "47", label: "Players Represented" },
    { value: "23", label: "Transfers Completed" },
    { value: "€85M", label: "Transfer Volume" },
    { value: "18", label: "Countries Covered" },
  ];

  const services = [
    { icon: "👤", title: "Career Management", desc: "Complete 360° career guidance from youth to professional peak." },
    { icon: "✈️", title: "International Transfers", desc: "Global network connecting talent with elite clubs worldwide." },
    { icon: "📝", title: "Contract Negotiation", desc: "Expert legal representation and financial optimization." },
    { icon: "📣", title: "Brand & Marketing", desc: "Build your personal brand and commercial portfolio." },
    { icon: "🧠", title: "Mental Development", desc: "Psychological support and winning mindset coaching." },
    { icon: "🌍", title: "Global Opportunities", desc: "Access to leagues in Europe, America, Asia and beyond." },
  ];

  const testimonials = [
    { name: "Lucas Ferreira", club: "Flamengo", flag: "🇧🇷", text: "Royal Pro didn't just negotiate my contract — they managed my entire career trajectory. I went from the youth team to the first team in 18 months.", stars: 5 },
    { name: "Kevin Owusu", club: "Anderlecht", flag: "🇬🇭", text: "Moving to Europe seemed impossible. Royal Pro made it happen in 6 months. Professional, transparent, and truly invested in my future.", stars: 5 },
    { name: "Diego Montoya", club: "América de Cali", flag: "🇨🇴", text: "The network they have is unmatched. Three months after signing with Royal Pro, I had offers from two European clubs.", stars: 5 },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.navyDark} 60%, ${COLORS.dark} 100%)`,
        position: "relative",
        display: "flex", alignItems: "center",
        overflow: "hidden",
        paddingTop: 80,
      }} className="field-pattern">
        {/* Decorative elements */}
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0,
          width: "45%",
          background: `linear-gradient(135deg, transparent, rgba(27,42,92,0.6))`,
        }} />
        <div style={{
          position: "absolute", right: "5%", top: "50%",
          transform: "translateY(-50%)",
          width: 380, height: 380,
          borderRadius: "50%",
          border: `2px solid rgba(125,185,232,0.1)`,
          animation: "float 6s ease-in-out infinite",
        }}>
          <div style={{
            position: "absolute", inset: 30,
            borderRadius: "50%",
            border: `1px solid rgba(125,185,232,0.15)`,
          }}>
            <div style={{
              position: "absolute", inset: 40,
              borderRadius: "50%",
              border: `1px solid rgba(125,185,232,0.2)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 100,
            }}>⚽</div>
          </div>
        </div>

        <div style={{ position: "absolute", top: 200, left: -40, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(125,185,232,0.05), transparent)" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px", width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 620 }}>
            <div style={{ animation: "fadeUp 0.6s ease forwards" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <div style={{ width: 40, height: 2, background: COLORS.skyBlue }} />
                <span className="section-tag">Football · Performance · Gestão</span>
              </div>
              <h1 style={{
                fontFamily: "'Bebas Neue', cursive",
                fontSize: "clamp(54px, 8vw, 96px)",
                lineHeight: 0.95,
                letterSpacing: 3,
                marginBottom: 24,
              }}>
                CONECTAR O<br />
                <span style={{ color: COLORS.skyBlue }}>TALENTO</span><br />
                AO TOPO.
              </h1>
              <p style={{ fontSize: 17, lineHeight: 1.7, color: "rgba(255,255,255,0.7)", marginBottom: 40, maxWidth: 480 }}>
                Acompanhamento humanizado, desempenho de elite e profissionalismo de excelência. Bem-vindos ao novo capítulo digital da Royal Pro Agency.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => setActivePage("public-players")}>NOSSOS JOGADORES</button>
                <button className="btn-outline" onClick={() => setActivePage("contact")}>FALAR COM AGENTE</button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
          <div style={{ width: 1, height: 60, background: "linear-gradient(to bottom, rgba(125,185,232,0.5), transparent)", margin: "0 auto" }} />
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ background: COLORS.navyDark, padding: "60px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 1, background: "rgba(125,185,232,0.1)" }}>
            {stats.map((s, i) => (
              <div key={i} style={{ textAlign: "center", padding: "40px 20px", background: COLORS.navyDark }}>
                <div className="number-big" style={{ fontSize: 56 }}>{s.value}</div>
                <div style={{ color: COLORS.gray, fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", marginTop: 8 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section style={{ padding: "100px 40px", background: COLORS.dark }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div className="divider" />
              <span className="section-tag">Nossa Missão</span>
            </div>
            <h2 className="section-title" style={{ marginBottom: 24 }}>FUTEBOL NÃO É SÓ UM JOGO.<br /><span>É UMA CARREIRA.</span></h2>
            <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.8, marginBottom: 20 }}>
              A Royal Pro Agency nasceu da paixão pelo futebol e do compromisso com a excelência. Somos mais do que uma agência — somos parceiros de carreira, parceiros de vida.
            </p>
            <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.8, marginBottom: 32 }}>
              Nossa abordagem humanizada garante que cada jogador seja tratado como um ser humano completo, com necessidades dentro e fora dos gramados.
            </p>
            <div style={{ display: "flex", gap: 40 }}>
              {[["Credibilidade", "💎"], ["Performance", "⚡"], ["Humanidade", "❤️"]].map(([v, i]) => (
                <div key={v} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{i}</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12, letterSpacing: 2, color: COLORS.skyBlue, textTransform: "uppercase" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{
              background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.navyDark})`,
              border: `1px solid rgba(125,185,232,0.2)`,
              borderRadius: 16,
              padding: 40,
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: -20, right: -20, width: 200, height: 200, background: "radial-gradient(circle, rgba(125,185,232,0.1), transparent)", borderRadius: "50%" }} />
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 18, letterSpacing: 4, color: COLORS.skyBlue, marginBottom: 24 }}>NOSSOS VALORES</div>
              {["Gestão de Carreira Humanizada", "Desenvolvimento Mental e Disciplinar", "Planejamento Estratégico de Futuro", "Suporte Completo Fora de Campo", "Acesso a Mercados Globais"].map((v, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 4, background: COLORS.skyBlue, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: COLORS.navy, fontWeight: 800, flexShrink: 0 }}>✓</div>
                  <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 15 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Players */}
      <section style={{ padding: "100px 40px", background: COLORS.navyDark }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <span className="section-tag">Nosso Elenco</span>
            <h2 className="section-title" style={{ marginTop: 12 }}>JOGADORES EM <span>DESTAQUE</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {PLAYERS.slice(0, 3).map(player => (
              <PublicPlayerCard key={player.id} player={player} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <button className="btn-primary" onClick={() => setActivePage("public-players")}>VER TODOS OS JOGADORES</button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "100px 40px", background: COLORS.dark }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <span className="section-tag">O Que Fazemos</span>
            <h2 className="section-title" style={{ marginTop: 12 }}>NOSSOS <span>SERVIÇOS</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {services.map((s, i) => (
              <div key={i} className="player-card" style={{ borderRadius: 12, padding: 32 }}>
                <div style={{ fontSize: 40, marginBottom: 20 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 24, letterSpacing: 2, marginBottom: 12 }}>{s.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, fontSize: 14 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "100px 40px", background: COLORS.navyDark }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <span className="section-tag">Depoimentos</span>
            <h2 className="section-title" style={{ marginTop: 12 }}>O QUE DIZEM NOSSOS <span>JOGADORES</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {testimonials.map((t, i) => (
              <div key={i} className="glass" style={{ borderRadius: 12, padding: 32 }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
                  {"★★★★★".split("").map((s, j) => <span key={j} className="star">{s}</span>)}
                </div>
                <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.8, marginBottom: 24, fontStyle: "italic", fontSize: 15 }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.skyBlue})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue', cursive", fontSize: 18 }}>
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name} {t.flag}</div>
                    <div style={{ color: COLORS.gray, fontSize: 13 }}>{t.club}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "100px 40px",
        background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.navyDark})`,
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 className="section-title" style={{ marginBottom: 20 }}>PRONTO PARA ELEVAR SUA<br /><span>CARREIRA AO NÍVEL ROYAL?</span></h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 18, marginBottom: 40, maxWidth: 500, margin: "0 auto 40px" }}>
            Junte-se à nossa visão. Entre em contato e vamos conversar sobre o seu futuro.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-gold" onClick={() => setActivePage("contact")}>FALAR COM AGENTE</button>
            <button className="btn-outline" onClick={() => setActivePage("about")}>CONHECER A AGÊNCIA</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: COLORS.dark, borderTop: "1px solid rgba(125,185,232,0.1)", padding: "60px 40px 30px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
            <div>
              <RPLogo size={36} />
              <p style={{ color: COLORS.gray, fontSize: 14, lineHeight: 1.8, marginTop: 20, maxWidth: 260 }}>
                Futebol | Performance | Gestão. A nova era da representação de atletas.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                {["📷", "💼", "🐦"].map((icon, i) => (
                  <div key={i} style={{ width: 36, height: 36, border: "1px solid rgba(125,185,232,0.3)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.3s" }}>
                    <span style={{ fontSize: 16 }}>{icon}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 12, color: COLORS.skyBlue, fontSize: 13 }}>@royalproagency</div>
            </div>
            {[
              { title: "Agency", links: ["About Us", "Our Team", "Services", "News"] },
              { title: "Players", links: ["Our Squad", "Transfers", "Statistics", "Prospects"] },
              { title: "Contact", links: ["WhatsApp", "Email", "Instagram", "LinkedIn"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 3, textTransform: "uppercase", color: COLORS.skyBlue, marginBottom: 20 }}>{col.title}</div>
                {col.links.map(link => (
                  <div key={link} style={{ color: COLORS.gray, fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.3s" }}>{link}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ color: COLORS.gray, fontSize: 13 }}>© 2026 Royal Pro Agency. All rights reserved.</div>
            <div style={{ color: COLORS.gray, fontSize: 13 }}>royalpro.com</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Public Player Card
const PublicPlayerCard = ({ player }) => (
  <div className="player-card" style={{ borderRadius: 12 }}>
    <div style={{ height: 180, background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.navyDark})`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ fontSize: 60, opacity: 0.3, position: "absolute", top: -10, right: -10, transform: "rotate(20deg)" }}>⚽</div>
      <div style={{ width: 90, height: 90, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.skyBlue}, ${COLORS.navy})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue', cursive", fontSize: 32, border: "3px solid rgba(255,255,255,0.2)", position: "relative", zIndex: 1 }}>
        {player.photo}
      </div>
    </div>
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
        <div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 18 }}>{player.name}</div>
          <div style={{ color: COLORS.skyBlue, fontSize: 13, marginTop: 2 }}>{player.position}</div>
        </div>
        <span style={{ fontSize: 22 }}>{player.flag}</span>
      </div>
      <div style={{ color: COLORS.gray, fontSize: 13, marginTop: 8 }}>{player.club}</div>
      <div style={{ display: "flex", gap: 16, marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        {[["Age", player.age], ["Height", player.height], ["Foot", player.foot]].map(([k, v]) => (
          <div key={k}>
            <div style={{ color: COLORS.gray, fontSize: 11, letterSpacing: 1 }}>{k}</div>
            <div style={{ fontWeight: 600, fontSize: 14, marginTop: 2 }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ============================================================
// PUBLIC — PLAYERS PAGE
// ============================================================
const PublicPlayersPage = () => (
  <div style={{ paddingTop: 80, minHeight: "100vh", background: COLORS.dark }}>
    <div style={{ background: `linear-gradient(135deg, ${COLORS.navyDark}, ${COLORS.dark})`, padding: "80px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <span className="section-tag">Nosso Elenco</span>
        <h1 className="section-title" style={{ marginTop: 12, marginBottom: 8 }}>NOSSOS <span>JOGADORES</span></h1>
        <p style={{ color: COLORS.gray }}>Talentos representados pela Royal Pro Agency ao redor do mundo</p>
      </div>
    </div>
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 40px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
        {PLAYERS.map(player => <PublicPlayerCard key={player.id} player={player} />)}
      </div>
    </div>
  </div>
);

// ============================================================
// PUBLIC — CONTACT PAGE
// ============================================================
const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <div style={{ paddingTop: 80, minHeight: "100vh", background: COLORS.dark }}>
      <div style={{ background: `linear-gradient(135deg, ${COLORS.navyDark}, ${COLORS.dark})`, padding: "80px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="section-tag">Entre em Contato</span>
          <h1 className="section-title" style={{ marginTop: 12 }}>VAMOS CONVERSAR<br />SOBRE <span>SEU FUTURO</span></h1>
        </div>
      </div>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          <div>
            <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 28, letterSpacing: 2, marginBottom: 32 }}>INFORMAÇÕES DE CONTATO</h3>
            {[
              { icon: "💬", label: "WhatsApp", value: "+55 (11) 99999-0000", color: "#25D366" },
              { icon: "✉️", label: "Email", value: "contato@royalpro.com", color: COLORS.skyBlue },
              { icon: "📷", label: "Instagram", value: "@royalproagency", color: "#E1306C" },
              { icon: "🌍", label: "Website", value: "royalpro.com", color: COLORS.gold },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 24, padding: 20, background: "rgba(255,255,255,0.03)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)", cursor: "pointer", transition: "all 0.3s" }}>
                <div style={{ fontSize: 28 }}>{item.icon}</div>
                <div>
                  <div style={{ color: COLORS.gray, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
                  <div style={{ color: item.color, fontWeight: 600, fontSize: 16 }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="glass" style={{ borderRadius: 16, padding: 40 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
                <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 28, letterSpacing: 2, marginBottom: 12 }}>MENSAGEM ENVIADA!</h3>
                <p style={{ color: COLORS.gray }}>Nossa equipe entrará em contato em breve.</p>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 24, letterSpacing: 2, marginBottom: 28 }}>ENVIAR MENSAGEM</h3>
                {["name", "email", "phone"].map(field => (
                  <div key={field} style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontSize: 12, letterSpacing: 2, color: COLORS.skyBlue, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>
                      {field === "name" ? "Nome" : field === "email" ? "Email" : "WhatsApp / Telefone"}
                    </label>
                    <input className="input-field" value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} />
                  </div>
                ))}
                <div style={{ marginBottom: 28 }}>
                  <label style={{ display: "block", fontSize: 12, letterSpacing: 2, color: COLORS.skyBlue, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>Mensagem</label>
                  <textarea className="input-field" rows={5} style={{ resize: "vertical" }} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Fale sobre você e seus objetivos..." />
                </div>
                <button className="btn-gold" style={{ width: "100%" }} onClick={() => setSent(true)}>ENVIAR MENSAGEM</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const C = {
  navy: "#1B2A5C", navyDk: "#0F1A3A", navyLt: "#243570",
  sky: "#7DB9E8", skyLt: "#A8D1F0",
  gold: "#C9A84C", goldLt: "#E8C97A",
  white: "#FFFFFF", offWhite: "#F4F6FA",
  gray: "#8892A4", grayLt: "#E8ECF4",
  dark: "#0A1020",
  green: "#34D399", red: "#EF4444", amber: "#F59E0B", purple: "#A78BFA",
};

// ============================================================
// EXPORTAR CSV — abre direto no Excel
// ============================================================
const exportarCSV = (dados, colunas, nomeArquivo) => {
  const cabecalho = colunas.map(c => c.label).join(";");
  const linhas = dados.map(row =>
    colunas.map(c => {
      const val = row[c.key] !== undefined && row[c.key] !== null ? row[c.key] : "";
      return '"' + String(val).replace(/"/g, '""') + '"';
    }).join(";")
  );
  const bom = "\uFEFF";
  const conteudo = bom + [cabecalho, ...linhas].join("\n");
  const blob = new Blob([conteudo], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = nomeArquivo + "_" + new Date().toLocaleDateString("pt-BR").replace(/\//g, "-") + ".csv";
  link.click();
  URL.revokeObjectURL(url);
};

const BtnExportar = ({ onClick }) => (
  <button
    className="btn btn-sm"
    onClick={onClick}
    style={{ background: "rgba(52,211,153,.12)", color: "#34D399", border: "1px solid rgba(52,211,153,.3)", display: "flex", alignItems: "center", gap: 6 }}
  >
    ⬇️ Exportar Excel
  </button>
);

// ============================================================
// DADOS DE EXEMPLO
// ============================================================
const dadosJogadores = [
  { id: 1, nome: "Lucas Ferreira", nascimento: "2003-04-12", idade: 23, nacionalidade: "Brasil", bandeira: "🇧🇷", posicao: "Meia Atacante", clube: "Flamengo", telefone: "+55 21 99999-0001", email: "lucas@email.com", instagram: "@lucasf10", whatsapp: "+55 21 99999-0001", video: "youtube.com/lucasf", notas: "Ótima temporada. Clube quer renovar.", status: "Jogador Ativo", contrato: "Dez/2025" },
  { id: 2, nome: "Diego Montoya", nascimento: "2000-08-22", idade: 25, nacionalidade: "Colômbia", bandeira: "🇨🇴", posicao: "Zagueiro", clube: "América de Cali", telefone: "+57 99999-0002", email: "diego@email.com", instagram: "@diegom5", whatsapp: "+57 99999-0002", video: "", notas: "Interesse de clube português.", status: "Em Negociação", contrato: "Jun/2026" },
  { id: 3, nome: "Mateo Alves", nascimento: "2006-01-15", idade: 20, nacionalidade: "Uruguai", bandeira: "🇺🇾", posicao: "Atacante", clube: "Nacional", telefone: "+598 99999-0003", email: "mateo@email.com", instagram: "@mateoa9", whatsapp: "+598 99999-0003", video: "youtube.com/mateoa", notas: "Contrato vence em dezembro. Urgente.", status: "Disponível p/ Transfer.", contrato: "Dez/2024" },
  { id: 4, nome: "André Costa", nascimento: "2004-07-03", idade: 21, nacionalidade: "Portugal", bandeira: "🇵🇹", posicao: "Lateral Direito", clube: "Benfica B", telefone: "+351 99999-0004", email: "andre@email.com", instagram: "@andrec2", whatsapp: "+351 99999-0004", video: "", notas: "Passaporte europeu. Alta demanda.", status: "Jogador Ativo", contrato: "Jun/2026" },
  { id: 5, nome: "Kevin Owusu", nascimento: "2002-11-30", idade: 23, nacionalidade: "Gana", bandeira: "🇬🇭", posicao: "Ponta", clube: "Anderlecht", telefone: "+32 99999-0005", email: "kevin@email.com", instagram: "@kevino7", whatsapp: "+32 99999-0005", video: "youtube.com/kevino", notas: "Proposta da Bundesliga chegando.", status: "Em Negociação", contrato: "Jun/2025" },
];

const dadosProspectos = [
  { id: 1, nome: "Bruno Teixeira", idade: 18, nacionalidade: "Brasil", bandeira: "🇧🇷", posicao: "Volante", clube: "Fluminense Sub-20", contato: "+55 21 88888-0001", indicadoPor: "Carlos Mendes (Scout)", interesse: "Alto", notas: "Vídeo impressionante. Marcar observação.", video: "youtube.com/brunotx", proximaAcao: "2026-05-12", status: "Contactado" },
  { id: 2, nome: "Santiago Ríos", idade: 21, nacionalidade: "Argentina", bandeira: "🇦🇷", posicao: "Meia", clube: "San Lorenzo", contato: "+54 99888-0002", indicadoPor: "Indicação direta", interesse: "Médio", notas: "Aguardando resposta do empresário atual.", video: "", proximaAcao: "2026-05-15", status: "Novo Prospecto" },
  { id: 3, nome: "Yaw Mensah", idade: 19, nacionalidade: "Gana", bandeira: "🇬🇭", posicao: "Atacante", clube: "Hearts of Oak", contato: "+233 88888-0003", indicadoPor: "James Okafor (Parceiro)", interesse: "Muito Alto", notas: "Impressionante. Apressar abordagem.", video: "youtube.com/yawm", proximaAcao: "2026-05-11", status: "Interessado" },
];

const dadosContatos = [
  { id: 1, nome: "Miguel Ferreira", clube: "Sporting CP", pais: "Portugal", bandeira: "🇵🇹", liga: "Primeira Liga", cargo: "Diretor Esportivo", telefone: "+351 21 999-0001", whatsapp: "+351 21 999-0001", email: "mferreira@sporting.pt", instagram: "@miguelferreira", relacionamento: "Forte", ultimoContato: "2026-05-09", proximoFollowUp: "2026-05-13", notas: "Quer lateral direito e meia. Prefere jogadores com passaporte UE.", necessidades: "Lateral Direito, Meia", status: "Relacionamento Ativo" },
  { id: 2, nome: "Jan De Backer", clube: "Club Brugge", pais: "Bélgica", bandeira: "🇧🇪", liga: "Pro League", cargo: "Diretor Técnico", telefone: "+32 50 999-001", whatsapp: "+32 50 999-001", email: "jdbacker@clubbrugge.be", instagram: "", relacionamento: "Morno", ultimoContato: "2026-05-01", proximoFollowUp: "2026-05-11", notas: "Aberto a atacantes da América do Sul. Orçamento médio.", necessidades: "Atacante, Ponta", status: "Follow-up Necessário" },
  { id: 3, nome: "Rasmus Berg", clube: "FC Midtjylland", pais: "Dinamarca", bandeira: "🇩🇰", liga: "Superligaen", cargo: "Diretor de Futebol", telefone: "+45 99 99-001", whatsapp: "+45 99 99-001", email: "rberg@fcm.dk", instagram: "@rasmusberg", relacionamento: "Muito Importante", ultimoContato: "2026-05-08", proximoFollowUp: "2026-05-12", notas: "Parceiro estratégico. Sempre receptivo. Quer ponteiros velozes.", necessidades: "Ponta, Atacante", status: "Contato Importante" },
  { id: 4, nome: "Roberto Sena", clube: "Fluminense FC", pais: "Brasil", bandeira: "🇧🇷", liga: "Brasileirão Série A", cargo: "Gerente de Futebol", telefone: "+55 21 99999-004", whatsapp: "+55 21 99999-004", email: "rsena@fluminense.com", instagram: "", relacionamento: "Frio", ultimoContato: "2026-04-20", proximoFollowUp: "2026-05-10", notas: "Ainda construindo relacionamento. Preferência por jogadores brasileiros.", necessidades: "Atacante, Volante", status: "Follow-up Necessário" },
  { id: 5, nome: "Ana Pereira", clube: "SL Benfica", pais: "Portugal", bandeira: "🇵🇹", liga: "Primeira Liga", cargo: "Analista de Mercado", telefone: "+351 99999-0005", whatsapp: "+351 99999-0005", email: "apereira@benfica.pt", instagram: "@anapereira", relacionamento: "Morno", ultimoContato: "2026-05-05", proximoFollowUp: "2026-05-18", notas: "Nova contato. Aberta a conversas sobre jovens talentos.", necessidades: "Jovens (sub-21)", status: "Novo Contato" },
];

const dadosAtividades = [
  { id: 1, data: "2026-05-09", tipo: "WhatsApp", contato: "Miguel Ferreira", clube: "Sporting CP", feitorPor: "Admin", notas: "Confirmou interesse em André Costa. Pediu vídeos da última temporada.", proximaAcao: "Enviar compilação de vídeos até dia 11" },
  { id: 2, data: "2026-05-08", tipo: "Ligação", contato: "Rasmus Berg", clube: "FC Midtjylland", feitorPor: "Admin", notas: "Conversa de 20 min. Quer ponteiro veloz, preferencialmente africano ou sul-americano.", proximaAcao: "Apresentar Kevin Owusu na próxima semana" },
  { id: 3, data: "2026-05-07", tipo: "E-mail", contato: "Jan De Backer", clube: "Club Brugge", feitorPor: "Admin", notas: "Enviado perfil do Mateo Alves. Aguardando resposta.", proximaAcao: "Follow-up por WhatsApp dia 11" },
  { id: 4, data: "2026-05-05", tipo: "Reunião", contato: "Ana Pereira", clube: "SL Benfica", feitorPor: "Admin", notas: "Primeiro encontro presencial em Lisboa. Muito receptiva. Quer sub-21 com passaporte.", proximaAcao: "Enviar portfólio de jovens" },
];

const dadosFollowUps = [
  { id: 1, contato: "Jan De Backer", clube: "Club Brugge", motivo: "Follow-up proposta Mateo Alves", vencimento: "2026-05-11", notas: "Enviar áudios e marcar call", status: "Pendente", tipo: "Contato Clube" },
  { id: 2, contato: "Rasmus Berg", clube: "FC Midtjylland", motivo: "Apresentar Kevin Owusu", vencimento: "2026-05-12", notas: "Preparar apresentação formal", status: "Pendente", tipo: "Contato Clube" },
  { id: 3, contato: "Roberto Sena", clube: "Fluminense FC", motivo: "Retomar contato — follow-up vencido", vencimento: "2026-05-10", notas: "Ligar para reconectar", status: "Pendente", tipo: "Contato Clube" },
  { id: 4, contato: "Yaw Mensah", clube: "Hearts of Oak", motivo: "Confirmar interesse do prospecto", vencimento: "2026-05-11", notas: "WhatsApp direto com o jogador", status: "Pendente", tipo: "Prospecto" },
  { id: 5, contato: "Miguel Ferreira", clube: "Sporting CP", motivo: "Enviar vídeos André Costa", vencimento: "2026-05-13", notas: "Compilação da última temporada", status: "Pendente", tipo: "Contato Clube" },
];

// ============================================================
// UTILITÁRIOS
// ============================================================
const hoje = "2026-05-10";
const isVencido = (data) => data < hoje;
const isHoje = (data) => data === hoje;
const isEstaSemana = (data) => data >= hoje && data <= "2026-05-17";

const formatarData = (d) => {
  if (!d) return "—";
  const [y, m, dia] = d.split("-");
  return `${dia}/${m}/${y}`;
};

const corRelacionamento = (r) => ({
  "Frio": C.gray, "Morno": C.amber, "Forte": C.green, "Muito Importante": C.gold
}[r] || C.gray);

const corStatus = (s) => ({
  "Jogador Ativo": C.green, "Em Negociação": C.amber, "Disponível p/ Transfer.": C.sky,
  "Aguardando Docs": C.purple, "Inativo": C.gray,
  "Novo Prospecto": C.gray, "Contactado": C.sky, "Interessado": C.green,
  "Não Interessado": C.red, "Follow-up Depois": C.amber, "Assinado": C.gold,
  "Novo Contato": C.gray, "Relacionamento Ativo": C.green, "Follow-up Necessário": C.amber,
  "Aguardando Resposta": C.sky, "Não Interessado ": C.red, "Contato Importante": C.gold,
  "Pendente": C.amber, "Concluído": C.green, "Adiado": C.gray,
}[s] || C.gray);

// ============================================================
// CSS GLOBAL
// ============================================================
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@300;400;500;600;700;800&family=Barlow+Condensed:wght@400;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Barlow', sans-serif; background: ${C.dark}; color: ${C.white}; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: ${C.navyDk}; }
  ::-webkit-scrollbar-thumb { background: ${C.sky}; border-radius: 2px; }

  @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
  @keyframes slideIn { from{transform:translateX(-100%)} to{transform:translateX(0)} }

  .fade-up { animation: fadeUp .5s ease forwards; }
  .fade-in { animation: fadeIn .4s ease forwards; }

  .glass { background: rgba(27,42,92,.35); backdrop-filter: blur(16px); border: 1px solid rgba(125,185,232,.12); }
  .glass-dark { background: rgba(10,16,32,.7); backdrop-filter: blur(16px); border: 1px solid rgba(125,185,232,.1); }

  .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:10px 20px; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:13px; letter-spacing:1.5px; text-transform:uppercase; cursor:pointer; border:none; border-radius:8px; transition:all .25s; white-space:nowrap; }
  .btn-primary { background:linear-gradient(135deg,${C.sky},${C.navy}); color:white; }
  .btn-primary:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(125,185,232,.35); }
  .btn-outline { background:transparent; color:${C.sky}; border:1px solid rgba(125,185,232,.4); }
  .btn-outline:hover { background:rgba(125,185,232,.08); border-color:${C.sky}; }
  .btn-gold { background:linear-gradient(135deg,${C.gold},${C.goldLt}); color:${C.navyDk}; }
  .btn-gold:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(201,168,76,.4); }
  .btn-danger { background:rgba(239,68,68,.12); color:${C.red}; border:1px solid rgba(239,68,68,.25); }
  .btn-danger:hover { background:rgba(239,68,68,.2); }
  .btn-sm { padding:6px 14px; font-size:11px; }
  .btn-icon { width:32px; height:32px; padding:0; border-radius:6px; background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08); color:${C.gray}; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; transition:all .2s; }
  .btn-icon:hover { background:rgba(125,185,232,.1); color:${C.sky}; border-color:rgba(125,185,232,.3); }

  .badge { display:inline-flex; align-items:center; padding:3px 9px; border-radius:20px; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:11px; letter-spacing:.8px; text-transform:uppercase; white-space:nowrap; }

  .input { background:rgba(255,255,255,.05); border:1px solid rgba(125,185,232,.18); color:white; padding:10px 14px; font-family:'Barlow',sans-serif; font-size:14px; border-radius:8px; outline:none; transition:all .25s; width:100%; }
  .input::placeholder { color:rgba(255,255,255,.25); }
  .input:focus { border-color:${C.sky}; background:rgba(125,185,232,.05); box-shadow:0 0 0 3px rgba(125,185,232,.1); }
  .input-label { display:block; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; color:${C.sky}; margin-bottom:6px; }
  textarea.input { resize:vertical; min-height:80px; }
  select.input { cursor:pointer; }
  select.input option { background:${C.navyDk}; }

  .card { background:linear-gradient(135deg,rgba(27,42,92,.5),rgba(10,16,32,.8)); border:1px solid rgba(125,185,232,.1); border-radius:12px; transition:all .3s; }
  .card:hover { border-color:rgba(125,185,232,.25); box-shadow:0 8px 30px rgba(0,0,0,.3); }

  .table { width:100%; border-collapse:collapse; }
  .table th { background:rgba(27,42,92,.4); color:${C.sky}; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; padding:12px 14px; text-align:left; border-bottom:1px solid rgba(125,185,232,.12); white-space:nowrap; }
  .table td { padding:12px 14px; border-bottom:1px solid rgba(255,255,255,.04); font-size:13px; color:rgba(255,255,255,.85); vertical-align:middle; }
  .table tr:hover td { background:rgba(125,185,232,.04); }

  .sidebar-link { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:8px; cursor:pointer; transition:all .2s; color:rgba(255,255,255,.5); font-size:13px; font-weight:500; border:1px solid transparent; margin-bottom:2px; text-decoration:none; }
  .sidebar-link:hover { background:rgba(125,185,232,.08); color:white; }
  .sidebar-link.active { background:linear-gradient(135deg,rgba(27,42,92,.8),rgba(125,185,232,.08)); color:${C.sky}; border-color:rgba(125,185,232,.2); }

  .nav-public { display:flex; align-items:center; gap:6px; }
  .nav-pub-link { color:rgba(255,255,255,.65); font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:13px; letter-spacing:1.5px; text-transform:uppercase; cursor:pointer; padding:8px 12px; border-radius:6px; transition:all .2s; border:none; background:none; white-space:nowrap; }
  .nav-pub-link:hover, .nav-pub-link.active { color:white; background:rgba(125,185,232,.1); }

  .section-tag { font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:11px; letter-spacing:3px; text-transform:uppercase; color:${C.sky}; }
  .section-title { font-family:'Bebas Neue',cursive; line-height:.95; letter-spacing:2px; }

  .kpi { background:linear-gradient(135deg,rgba(27,42,92,.5),rgba(10,16,32,.7)); border:1px solid rgba(125,185,232,.12); border-radius:12px; padding:20px; transition:all .3s; }
  .kpi:hover { border-color:rgba(125,185,232,.3); transform:translateY(-2px); }

  .progress { height:5px; background:rgba(255,255,255,.08); border-radius:3px; overflow:hidden; }
  .progress-fill { height:100%; border-radius:3px; background:linear-gradient(90deg,${C.sky},${C.navyLt}); transition:width 1s ease; }

  .dot-verde { width:8px; height:8px; border-radius:50%; background:${C.green}; display:inline-block; }
  .dot-amber { width:8px; height:8px; border-radius:50%; background:${C.amber}; display:inline-block; }
  .dot-red { width:8px; height:8px; border-radius:50%; background:${C.red}; display:inline-block; }

  .modal-bg { position:fixed; inset:0; background:rgba(0,0,0,.7); backdrop-filter:blur(4px); z-index:500; display:flex; align-items:center; justify-content:center; padding:16px; animation:fadeIn .2s ease; }
  .modal { background:${C.navyDk}; border:1px solid rgba(125,185,232,.2); border-radius:16px; width:100%; max-width:600px; max-height:90vh; overflow-y:auto; animation:fadeUp .3s ease; }

  .alert-vencido { background:rgba(239,68,68,.08); border:1px solid rgba(239,68,68,.2); border-radius:8px; padding:10px 14px; }
  .alert-hoje { background:rgba(245,158,11,.08); border:1px solid rgba(245,158,11,.2); border-radius:8px; padding:10px 14px; }
  .alert-semana { background:rgba(125,185,232,.05); border:1px solid rgba(125,185,232,.15); border-radius:8px; padding:10px 14px; }

  .scroll-x { overflow-x:auto; }
  .mob-hidden { display:block; }
  @media(max-width:640px) {
    .mob-hidden { display:none !important; }
    .mob-full { width:100% !important; }
    .mob-col { flex-direction:column !important; }
    .mob-p { padding:12px !important; }
  }

  .avatar { width:36px; height:36px; border-radius:50%; background:linear-gradient(135deg,${C.sky},${C.navy}); display:flex; align-items:center; justify-content:center; font-family:'Bebas Neue',cursive; font-size:14px; flex-shrink:0; border:2px solid rgba(125,185,232,.2); }

  .timeline-item { position:relative; padding-left:20px; padding-bottom:20px; }
  .timeline-item::before { content:''; position:absolute; left:0; top:6px; width:8px; height:8px; border-radius:50%; background:${C.sky}; }
  .timeline-item::after { content:''; position:absolute; left:3px; top:14px; width:2px; height:calc(100% - 10px); background:rgba(125,185,232,.15); }
  .timeline-item:last-child::after { display:none; }

  .tab { padding:8px 16px; border-radius:6px; cursor:pointer; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:12px; letter-spacing:1px; text-transform:uppercase; transition:all .2s; color:${C.gray}; background:transparent; border:none; }
  .tab.active { background:rgba(125,185,232,.12); color:${C.sky}; }
  .tab:hover { color:white; }

  .notif { width:8px; height:8px; background:${C.red}; border-radius:50%; position:absolute; top:-2px; right:-2px; }
`;

// ============================================================
// LOGO
// ============================================================
const Logo = ({ size = 32 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{ width: size, height: size, background: "white", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue',cursive", fontSize: size * 0.44, color: C.navy, flexShrink: 0 }}>RP</div>
    <div>
      <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: size * 0.4, color: "white", letterSpacing: 2, lineHeight: 1 }}>ROYAL PRO</div>
      <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: size * 0.22, color: C.sky, letterSpacing: 3, lineHeight: 1 }}>AGENCY</div>
    </div>
  </div>
);

// ============================================================
// MODAL GENÉRICO
// ============================================================
const Modal = ({ titulo, onFechar, children }) => (
  <div className="modal-bg" onClick={e => e.target === e.currentTarget && onFechar()}>
    <div className="modal">
      <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(125,185,232,.1)", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: C.navyDk, borderRadius: "16px 16px 0 0", zIndex: 1 }}>
        <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 22, letterSpacing: 2 }}>{titulo}</div>
        <button className="btn-icon" onClick={onFechar} style={{ fontSize: 16 }}>✕</button>
      </div>
      <div style={{ padding: 24 }}>{children}</div>
    </div>
  </div>
);

// ============================================================
// BADGE STATUS
// ============================================================
const BadgeStatus = ({ status }) => (
  <span className="badge" style={{ background: `${corStatus(status)}20`, color: corStatus(status), border: `1px solid ${corStatus(status)}40` }}>{status}</span>
);

// ============================================================
// CAMPO DO FORMULÁRIO
// ============================================================
const Campo = ({ label, children }) => (
  <div>
    <label className="input-label">{label}</label>
    {children}
  </div>
);

// ============================================================
// LOGIN
// ============================================================
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("admin@royalpro.com");
  const [senha, setSenha] = useState("royal2026");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const entrar = () => {
    if (!email || !senha) { setErro("Preencha todos os campos."); return; }
    setCarregando(true);
    setErro("");
    setTimeout(() => { setCarregando(false); onLogin("Admin"); }, 1000);
  };

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg,${C.dark},${C.navyDk})`, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", fontFamily: "'Bebas Neue',cursive", fontSize: "clamp(100px,25vw,220px)", color: "rgba(255,255,255,.02)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", userSelect: "none", letterSpacing: 10 }}>RP</div>
      <div style={{ width: "100%", maxWidth: 420, position: "relative", zIndex: 1, animation: "fadeUp .6s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Logo size={44} />
          <p style={{ color: C.gray, fontSize: 13, marginTop: 12, letterSpacing: 2, fontFamily: "'Barlow Condensed',sans-serif", textTransform: "uppercase" }}>Sistema Interno</p>
        </div>
        <div className="glass" style={{ borderRadius: 16, padding: 32 }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 28, letterSpacing: 2, marginBottom: 4 }}>ACESSO SEGURO</div>
            <p style={{ color: C.gray, fontSize: 13 }}>Entre com suas credenciais</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
            <Campo label="E-mail">
              <input className="input" value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="seu@email.com" />
            </Campo>
            <Campo label="Senha">
              <input className="input" value={senha} onChange={e => setSenha(e.target.value)} type="password" placeholder="••••••••" onKeyDown={e => e.key === "Enter" && entrar()} />
            </Campo>
          </div>
          {erro && <p style={{ color: C.red, fontSize: 13, marginBottom: 16 }}>{erro}</p>}
          <button className="btn btn-primary" style={{ width: "100%", padding: 13 }} onClick={entrar}>
            {carregando ? <div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin .7s linear infinite" }} /> : "ENTRAR"}
          </button>
          <p style={{ color: C.gray, fontSize: 12, textAlign: "center", marginTop: 16 }}>
            Demo: admin@royalpro.com / royal2026
          </p>
        </div>
      </div>
    </div>
  );
};
// ============================================================
// DASHBOARD INTERNO
// ============================================================
const Dashboard = ({ irPara }) => {
  const hoje = "2026-05-10";
  const vencidos = dadosFollowUps.filter(f => f.status === "Pendente" && f.vencimento < hoje);
  const hojeList = dadosFollowUps.filter(f => f.status === "Pendente" && f.vencimento === hoje);
  const semanaList = dadosFollowUps.filter(f => f.status === "Pendente" && f.vencimento > hoje && f.vencimento <= "2026-05-17");

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 28, letterSpacing: 2 }}>BOM DIA, <span style={{ color: C.sky }}>ADMIN</span> 👋</h2>
        <p style={{ color: C.gray, fontSize: 13 }}>Domingo, 10 de maio de 2026 — Visão geral da agência</p>
      </div>

      {/* Alertas do dia */}
      {vencidos.length > 0 && (
        <div className="alert-vencido" style={{ marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span className="dot-red" />
            <span style={{ color: C.red, fontWeight: 600, fontSize: 14 }}>{vencidos.length} follow-up(s) vencido(s)</span>
          </div>
          <button className="btn btn-sm btn-danger" onClick={() => irPara("followups")}>Ver agora</button>
        </div>
      )}
      {hojeList.length > 0 && (
        <div className="alert-hoje" style={{ marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span className="dot-amber" />
            <span style={{ color: C.amber, fontWeight: 600, fontSize: 14 }}>{hojeList.length} follow-up(s) para hoje</span>
          </div>
          <button className="btn btn-sm btn-outline" onClick={() => irPara("followups")}>Ver todos</button>
        </div>
      )}

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, marginBottom: 20 }}>
        {[
          { l: "Jogadores", v: dadosJogadores.length, ico: "👤", cor: C.sky, pg: "jogadores-int" },
          { l: "Prospectos", v: dadosProspectos.length, ico: "🔭", cor: C.gold, pg: "prospectos" },
          { l: "Contatos Clubes", v: dadosContatos.length, ico: "🏟️", cor: C.green, pg: "crm" },
          { l: "Follow-ups Hoje", v: hojeList.length + vencidos.length, ico: "⏰", cor: C.red, pg: "followups" },
        ].map((k, i) => (
          <div key={i} className="kpi" style={{ cursor: "pointer" }} onClick={() => irPara(k.pg)}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{k.ico}</div>
            <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 38, color: k.cor, lineHeight: 1, marginBottom: 4 }}>{k.v}</div>
            <div style={{ color: C.gray, fontSize: 12, fontFamily: "'Barlow Condensed',sans-serif", letterSpacing: 1, textTransform: "uppercase" }}>{k.l}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Follow-ups urgentes */}
        <div className="glass" style={{ borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(125,185,232,.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>🚨 Urgentes</span>
            <button className="btn btn-sm btn-outline" onClick={() => irPara("followups")}>Ver todos</button>
          </div>
          <div style={{ padding: "8px 0" }}>
            {[...vencidos, ...hojeList].slice(0, 4).map(f => (
              <div key={f.id} style={{ padding: "10px 20px", borderBottom: "1px solid rgba(255,255,255,.03)", display: "flex", gap: 12, alignItems: "center" }}>
                <span className={isVencido(f.vencimento) ? "dot-red" : "dot-amber"} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.contato}</div>
                  <div style={{ color: C.gray, fontSize: 11 }}>{f.clube} · {formatarData(f.vencimento)}</div>
                </div>
              </div>
            ))}
            {[...vencidos, ...hojeList].length === 0 && (
              <div style={{ padding: "20px", textAlign: "center", color: C.gray, fontSize: 13 }}>✅ Nenhum urgente!</div>
            )}
          </div>
        </div>

        {/* Contatos importantes */}
        <div className="glass" style={{ borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(125,185,232,.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>⭐ Contatos-Chave</span>
            <button className="btn btn-sm btn-outline" onClick={() => irPara("crm")}>Ver CRM</button>
          </div>
          <div style={{ padding: "8px 0" }}>
            {dadosContatos.filter(c => c.relacionamento === "Muito Importante" || c.relacionamento === "Forte").map(c => (
              <div key={c.id} style={{ padding: "10px 20px", borderBottom: "1px solid rgba(255,255,255,.03)", display: "flex", gap: 12, alignItems: "center" }}>
                <div className="avatar" style={{ fontSize: 14 }}>{c.bandeira}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{c.nome}</div>
                  <div style={{ color: C.gray, fontSize: 11 }}>{c.clube}</div>
                </div>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: corRelacionamento(c.relacionamento), flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </div>

        {/* Jogadores recentes */}
        <div className="glass" style={{ borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(125,185,232,.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>👤 Jogadores</span>
            <button className="btn btn-sm btn-outline" onClick={() => irPara("jogadores-int")}>Ver todos</button>
          </div>
          <div style={{ padding: "8px 0" }}>
            {dadosJogadores.slice(0, 4).map(j => (
              <div key={j.id} style={{ padding: "10px 20px", borderBottom: "1px solid rgba(255,255,255,.03)", display: "flex", gap: 12, alignItems: "center" }}>
                <div className="avatar" style={{ fontSize: 14 }}>{j.bandeira}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{j.nome}</div>
                  <div style={{ color: C.gray, fontSize: 11 }}>{j.posicao} · {j.clube}</div>
                </div>
                <BadgeStatus status={j.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Atividades recentes */}
        <div className="glass" style={{ borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(125,185,232,.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>📋 Atividades</span>
            <button className="btn btn-sm btn-outline" onClick={() => irPara("atividades")}>Ver todas</button>
          </div>
          <div style={{ padding: "8px 0" }}>
            {dadosAtividades.slice(0, 4).map(a => (
              <div key={a.id} style={{ padding: "10px 20px", borderBottom: "1px solid rgba(255,255,255,.03)", display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 18 }}>{{"WhatsApp": "💬", "Ligação": "📞", "E-mail": "✉️", "Reunião": "🤝"}[a.tipo] || "📝"}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{a.contato}</div>
                  <div style={{ color: C.gray, fontSize: 11 }}>{a.tipo} · {formatarData(a.data)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// MÓDULO JOGADORES INTERNOS
// ============================================================
const ModuloJogadores = () => {
  const [jogadores, setJogadores] = useState(dadosJogadores);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("Todos");
  const [modal, setModal] = useState(null); // null | "novo" | {jogador}
  const [form, setForm] = useState({});

  const statusOpcoes = ["Todos", "Jogador Ativo", "Em Negociação", "Disponível p/ Transfer.", "Aguardando Docs", "Inativo"];
  const filtrado = jogadores.filter(j => {
    const bOk = j.nome.toLowerCase().includes(busca.toLowerCase()) || j.clube.toLowerCase().includes(busca.toLowerCase()) || j.posicao.toLowerCase().includes(busca.toLowerCase());
    const sOk = filtroStatus === "Todos" || j.status === filtroStatus;
    return bOk && sOk;
  });

  const abrirNovo = () => { setForm({ status: "Jogador Ativo" }); setModal("novo"); };
  const abrirEditar = (j) => { setForm({ ...j }); setModal(j); };
  const salvar = () => {
    if (modal === "novo") setJogadores([...jogadores, { ...form, id: Date.now(), bandeira: "🏳️", idade: form.idade || "—" }]);
    else setJogadores(jogadores.map(j => j.id === modal.id ? { ...j, ...form } : j));
    setModal(null);
  };
  const excluir = (id) => { if (confirm("Excluir jogador?")) setJogadores(jogadores.filter(j => j.id !== id)); };

  const F = ({ label, campo, tipo = "text", opcoes }) => (
    <Campo label={label}>
      {opcoes ? (
        <select className="input" value={form[campo] || ""} onChange={e => setForm({ ...form, [campo]: e.target.value })}>
          {opcoes.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input className="input" type={tipo} value={form[campo] || ""} onChange={e => setForm({ ...form, [campo]: e.target.value })} />
      )}
    </Campo>
  );

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 26, letterSpacing: 2 }}>JOGADORES DA AGÊNCIA</h2>
          <p style={{ color: C.gray, fontSize: 13 }}>{filtrado.length} jogadores</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <BtnExportar onClick={() => exportarCSV(filtrado, [
            { key: "nome", label: "Nome" },
            { key: "nascimento", label: "Data Nascimento" },
            { key: "idade", label: "Idade" },
            { key: "nacionalidade", label: "Nacionalidade" },
            { key: "posicao", label: "Posição" },
            { key: "clube", label: "Clube" },
            { key: "contrato", label: "Contrato" },
            { key: "telefone", label: "Telefone" },
            { key: "whatsapp", label: "WhatsApp" },
            { key: "email", label: "E-mail" },
            { key: "instagram", label: "Instagram" },
            { key: "video", label: "Vídeo" },
            { key: "status", label: "Status" },
            { key: "notas", label: "Notas" },
          ], "jogadores_royal_pro")} />
          <button className="btn btn-primary btn-sm" onClick={abrirNovo}>＋ Adicionar Jogador</button>
        </div>
      </div>
      {/* Filtros */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <input className="input" placeholder="Buscar por nome, clube, posição..." value={busca} onChange={e => setBusca(e.target.value)} style={{ paddingLeft: 36 }} />
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.gray }}>🔍</span>
        </div>
        <select className="input" style={{ width: "auto", minWidth: 160 }} value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)}>
          {statusOpcoes.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      {/* Tabela */}
      <div className="glass" style={{ borderRadius: 12, overflow: "hidden" }}>
        <div className="scroll-x">
          <table className="table">
            <thead><tr>
              <th>Jogador</th><th>Posição</th><th>Clube</th><th>Contrato</th>
              <th className="mob-hidden">WhatsApp</th><th>Status</th><th>Ações</th>
            </tr></thead>
            <tbody>
              {filtrado.map(j => (
                <tr key={j.id}>
                  <td>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <div className="avatar" style={{ fontSize: 14 }}>{j.bandeira}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{j.nome}</div>
                        <div style={{ color: C.gray, fontSize: 11 }}>{j.nacionalidade} · {j.idade} anos</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: C.sky, fontSize: 13 }}>{j.posicao}</td>
                  <td style={{ fontSize: 13 }}>{j.clube}</td>
                  <td style={{ fontSize: 12, color: j.contrato?.includes("2024") ? C.red : "rgba(255,255,255,.7)" }}>{j.contrato || "—"}</td>
                  <td className="mob-hidden">
                    {j.whatsapp && <a href={`https://wa.me/${j.whatsapp.replace(/\D/g,"")}`} target="_blank" rel="noreferrer" style={{ color: "#25D366", fontSize: 13, textDecoration: "none" }}>💬 {j.whatsapp}</a>}
                  </td>
                  <td><BadgeStatus status={j.status} /></td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn-icon" title="Editar" onClick={() => abrirEditar(j)}>✏️</button>
                      <button className="btn-icon" title="Excluir" onClick={() => excluir(j.id)} style={{ color: C.red }}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtrado.length === 0 && <tr><td colSpan={7} style={{ textAlign: "center", color: C.gray, padding: 32 }}>Nenhum jogador encontrado.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
      {/* Modal */}
      {modal !== null && (
        <Modal titulo={modal === "novo" ? "ADICIONAR JOGADOR" : "EDITAR JOGADOR"} onFechar={() => setModal(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <F label="Nome Completo" campo="nome" />
            <F label="Data de Nascimento" campo="nascimento" tipo="date" />
            <F label="Nacionalidade" campo="nacionalidade" />
            <F label="Posição" campo="posicao" opcoes={["Goleiro","Zagueiro","Lateral Direito","Lateral Esquerdo","Volante","Meia","Meia Atacante","Ponta Direita","Ponta Esquerda","Atacante"]} />
            <F label="Clube Atual" campo="clube" />
            <F label="Vencimento do Contrato" campo="contrato" />
            <F label="Telefone" campo="telefone" />
            <F label="WhatsApp" campo="whatsapp" />
            <F label="E-mail" campo="email" tipo="email" />
            <F label="Instagram" campo="instagram" />
            <F label="Link do Vídeo" campo="video" />
            <F label="Status" campo="status" opcoes={["Jogador Ativo","Em Negociação","Disponível p/ Transfer.","Aguardando Docs","Inativo"]} />
          </div>
          <div style={{ marginTop: 14 }}><Campo label="Notas"><textarea className="input" value={form.notas || ""} onChange={e => setForm({ ...form, notas: e.target.value })} /></Campo></div>
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button className="btn btn-primary" onClick={salvar}>SALVAR</button>
            <button className="btn btn-outline" onClick={() => setModal(null)}>CANCELAR</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// MÓDULO PROSPECTOS
// ============================================================
const ModuloProspectos = () => {
  const [prospectos, setProspectos] = useState(dadosProspectos);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("Todos");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const statusOpcoes = ["Todos", "Novo Prospecto", "Contactado", "Interessado", "Não Interessado", "Follow-up Depois", "Assinado"];
  const filtrado = prospectos.filter(p => {
    const bOk = p.nome.toLowerCase().includes(busca.toLowerCase()) || p.clube.toLowerCase().includes(busca.toLowerCase());
    const sOk = filtroStatus === "Todos" || p.status === filtroStatus;
    return bOk && sOk;
  });

  const abrirNovo = () => { setForm({ status: "Novo Prospecto", interesse: "Médio" }); setModal("novo"); };
  const abrirEditar = (p) => { setForm({ ...p }); setModal(p); };
  const salvar = () => {
    if (modal === "novo") setProspectos([...prospectos, { ...form, id: Date.now(), bandeira: "🏳️" }]);
    else setProspectos(prospectos.map(p => p.id === modal.id ? { ...p, ...form } : p));
    setModal(null);
  };
  const excluir = (id) => { if (confirm("Excluir prospecto?")) setProspectos(prospectos.filter(p => p.id !== id)); };

  const F = ({ label, campo, tipo = "text", opcoes }) => (
    <Campo label={label}>
      {opcoes ? (
        <select className="input" value={form[campo] || ""} onChange={e => setForm({ ...form, [campo]: e.target.value })}>
          {opcoes.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input className="input" type={tipo} value={form[campo] || ""} onChange={e => setForm({ ...form, [campo]: e.target.value })} />
      )}
    </Campo>
  );

  const corInteresse = { "Muito Alto": C.red, "Alto": C.amber, "Médio": C.sky, "Baixo": C.gray };

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 26, letterSpacing: 2 }}>PROSPECTOS</h2>
          <p style={{ color: C.gray, fontSize: 13 }}>{filtrado.length} prospectos</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <BtnExportar onClick={() => exportarCSV(filtrado, [
            { key: "nome", label: "Nome" },
            { key: "idade", label: "Idade" },
            { key: "nacionalidade", label: "Nacionalidade" },
            { key: "posicao", label: "Posição" },
            { key: "clube", label: "Clube" },
            { key: "contato", label: "Contato" },
            { key: "indicadoPor", label: "Indicado Por" },
            { key: "interesse", label: "Nível de Interesse" },
            { key: "proximaAcao", label: "Próxima Ação" },
            { key: "video", label: "Vídeo" },
            { key: "status", label: "Status" },
            { key: "notas", label: "Notas" },
          ], "prospectos_royal_pro")} />
          <button className="btn btn-primary btn-sm" onClick={abrirNovo}>＋ Adicionar Prospecto</button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <input className="input" placeholder="Buscar prospectos..." value={busca} onChange={e => setBusca(e.target.value)} style={{ paddingLeft: 36 }} />
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.gray }}>🔍</span>
        </div>
        <select className="input" style={{ width: "auto", minWidth: 160 }} value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)}>
          {statusOpcoes.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
        {filtrado.map(p => (
          <div key={p.id} className="card" style={{ borderRadius: 12, padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div className="avatar" style={{ fontSize: 14 }}>{p.bandeira}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{p.nome}</div>
                  <div style={{ color: C.sky, fontSize: 12 }}>{p.posicao} · {p.idade} anos</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                <button className="btn-icon" onClick={() => abrirEditar(p)}>✏️</button>
                <button className="btn-icon" onClick={() => excluir(p.id)} style={{ color: C.red }}>🗑️</button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
              <div><div style={{ color: C.gray, fontSize: 10, letterSpacing: 1, marginBottom: 2 }}>CLUBE</div><div style={{ fontSize: 13 }}>{p.clube}</div></div>
              <div><div style={{ color: C.gray, fontSize: 10, letterSpacing: 1, marginBottom: 2 }}>INDICADO POR</div><div style={{ fontSize: 13 }}>{p.indicadoPor}</div></div>
              <div><div style={{ color: C.gray, fontSize: 10, letterSpacing: 1, marginBottom: 2 }}>PRÓXIMA AÇÃO</div><div style={{ fontSize: 13, color: isVencido(p.proximaAcao) ? C.red : isHoje(p.proximaAcao) ? C.amber : "inherit" }}>{formatarData(p.proximaAcao)}</div></div>
              <div><div style={{ color: C.gray, fontSize: 10, letterSpacing: 1, marginBottom: 2 }}>INTERESSE</div><div style={{ fontSize: 13, color: corInteresse[p.interesse], fontWeight: 700 }}>{p.interesse}</div></div>
            </div>
            {p.notas && <p style={{ color: "rgba(255,255,255,.55)", fontSize: 12, lineHeight: 1.6, marginBottom: 10, borderTop: "1px solid rgba(255,255,255,.05)", paddingTop: 10 }}>{p.notas}</p>}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <BadgeStatus status={p.status} />
              {p.video && <a href={p.video} target="_blank" rel="noreferrer" style={{ color: C.sky, fontSize: 12, textDecoration: "none" }}>🎥 Vídeo</a>}
            </div>
          </div>
        ))}
        {filtrado.length === 0 && <div style={{ color: C.gray, textAlign: "center", padding: 40, gridColumn: "1/-1" }}>Nenhum prospecto encontrado.</div>}
      </div>
      {modal !== null && (
        <Modal titulo={modal === "novo" ? "ADICIONAR PROSPECTO" : "EDITAR PROSPECTO"} onFechar={() => setModal(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <F label="Nome Completo" campo="nome" />
            <F label="Idade" campo="idade" tipo="number" />
            <F label="Nacionalidade" campo="nacionalidade" />
            <F label="Posição" campo="posicao" opcoes={["Goleiro","Zagueiro","Lateral Direito","Lateral Esquerdo","Volante","Meia","Meia Atacante","Ponta Direita","Ponta Esquerda","Atacante"]} />
            <F label="Clube Atual" campo="clube" />
            <F label="Contato" campo="contato" />
            <F label="Indicado Por" campo="indicadoPor" />
            <F label="Nível de Interesse" campo="interesse" opcoes={["Muito Alto","Alto","Médio","Baixo"]} />
            <F label="Próxima Ação" campo="proximaAcao" tipo="date" />
            <F label="Link do Vídeo" campo="video" />
            <F label="Status" campo="status" opcoes={["Novo Prospecto","Contactado","Interessado","Não Interessado","Follow-up Depois","Assinado"]} />
          </div>
          <div style={{ marginTop: 14 }}><Campo label="Notas"><textarea className="input" value={form.notas || ""} onChange={e => setForm({ ...form, notas: e.target.value })} /></Campo></div>
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button className="btn btn-primary" onClick={salvar}>SALVAR</button>
            <button className="btn btn-outline" onClick={() => setModal(null)}>CANCELAR</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// MÓDULO CRM DE CLUBES — FOCO PRINCIPAL
// ============================================================
const ModuloCRM = () => {
  const [contatos, setContatos] = useState(dadosContatos);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("Todos");
  const [filtroRel, setFiltroRel] = useState("Todos");
  const [detalhe, setDetalhe] = useState(null);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [novaAtividade, setNovaAtividade] = useState({ tipo: "WhatsApp", notas: "", proximaAcao: "" });
  const [atividades, setAtividades] = useState(dadosAtividades);

  const statusOpcoes = ["Todos", "Novo Contato", "Relacionamento Ativo", "Follow-up Necessário", "Aguardando Resposta", "Contato Importante"];
  const relOpcoes = ["Todos", "Frio", "Morno", "Forte", "Muito Importante"];

  const filtrado = contatos.filter(c => {
    const bOk = c.nome.toLowerCase().includes(busca.toLowerCase()) || c.clube.toLowerCase().includes(busca.toLowerCase()) || c.liga.toLowerCase().includes(busca.toLowerCase());
    const sOk = filtroStatus === "Todos" || c.status === filtroStatus;
    const rOk = filtroRel === "Todos" || c.relacionamento === filtroRel;
    return bOk && sOk && rOk;
  });

  const abrirNovo = () => { setForm({ status: "Novo Contato", relacionamento: "Frio" }); setModal("novo"); };
  const abrirEditar = (c) => { setForm({ ...c }); setModal(c); setDetalhe(null); };
  const salvar = () => {
    if (modal === "novo") setContatos([...contatos, { ...form, id: Date.now(), bandeira: "🏳️", ultimoContato: hoje }]);
    else setContatos(contatos.map(c => c.id === modal.id ? { ...c, ...form } : c));
    setModal(null);
  };
  const excluir = (id) => { if (confirm("Excluir contato?")) { setContatos(contatos.filter(c => c.id !== id)); if (detalhe?.id === id) setDetalhe(null); } };
  const registrarAtividade = () => {
    if (!novaAtividade.notas) return;
    const nova = { id: Date.now(), data: hoje, tipo: novaAtividade.tipo, contato: detalhe.nome, clube: detalhe.clube, feitorPor: "Admin", notas: novaAtividade.notas, proximaAcao: novaAtividade.proximaAcao };
    setAtividades([nova, ...atividades]);
    if (novaAtividade.proximaAcao) {
      setContatos(contatos.map(c => c.id === detalhe.id ? { ...c, ultimoContato: hoje, proximoFollowUp: novaAtividade.proximaAcao } : c));
      setDetalhe({ ...detalhe, ultimoContato: hoje, proximoFollowUp: novaAtividade.proximaAcao });
    }
    setNovaAtividade({ tipo: "WhatsApp", notas: "", proximaAcao: "" });
  };

  const F = ({ label, campo, tipo = "text", opcoes }) => (
    <Campo label={label}>
      {opcoes ? (
        <select className="input" value={form[campo] || ""} onChange={e => setForm({ ...form, [campo]: e.target.value })}>
          {opcoes.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input className="input" type={tipo} value={form[campo] || ""} onChange={e => setForm({ ...form, [campo]: e.target.value })} />
      )}
    </Campo>
  );

  if (detalhe) {
    const atividadesContato = atividades.filter(a => a.contato === detalhe.nome);
    return (
      <div style={{ padding: 20 }}>
        <button className="btn btn-sm btn-outline" style={{ marginBottom: 20 }} onClick={() => setDetalhe(null)}>← Voltar ao CRM</button>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Info do contato */}
          <div className="glass" style={{ borderRadius: 12, padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <div className="avatar" style={{ width: 52, height: 52, fontSize: 22 }}>{detalhe.bandeira}</div>
                <div>
                  <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 22 }}>{detalhe.nome}</div>
                  <div style={{ color: C.gray, fontSize: 13 }}>{detalhe.cargo} · {detalhe.clube}</div>
                  <div style={{ marginTop: 6 }}><BadgeStatus status={detalhe.status} /></div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button className="btn-icon" onClick={() => abrirEditar(detalhe)}>✏️</button>
                <button className="btn-icon" onClick={() => excluir(detalhe.id)} style={{ color: C.red }}>🗑️</button>
              </div>
            </div>
            {[["📞 Telefone", detalhe.telefone], ["💬 WhatsApp", detalhe.whatsapp], ["✉️ E-mail", detalhe.email], ["📷 Instagram", detalhe.instagram], ["🏟️ Liga", detalhe.liga], ["🌍 País", detalhe.pais], ["🎯 Necessidades", detalhe.necessidades], ["📅 Último Contato", formatarData(detalhe.ultimoContato)], ["📅 Próximo Follow-up", formatarData(detalhe.proximoFollowUp)]].map(([k, v]) => v ? (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,.04)", gap: 12 }}>
                <span style={{ color: C.gray, fontSize: 13, flexShrink: 0 }}>{k}</span>
                <span style={{ fontSize: 13, textAlign: "right", color: k.includes("Follow-up") && isVencido(detalhe.proximoFollowUp) ? C.red : k.includes("Follow-up") && isHoje(detalhe.proximoFollowUp) ? C.amber : "rgba(255,255,255,.85)" }}>{v}</span>
              </div>
            ) : null)}
            <div style={{ marginTop: 14 }}>
              <div style={{ color: C.gray, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>Nível de Relacionamento</div>
              <div style={{ display: "inline-flex", gap: 4 }}>
                {["Frio","Morno","Forte","Muito Importante"].map(r => (
                  <div key={r} style={{ padding: "4px 10px", borderRadius: 20, background: detalhe.relacionamento === r ? `${corRelacionamento(r)}25` : "rgba(255,255,255,.04)", border: `1px solid ${detalhe.relacionamento === r ? corRelacionamento(r) : "rgba(255,255,255,.08)"}`, color: detalhe.relacionamento === r ? corRelacionamento(r) : C.gray, fontSize: 11, fontWeight: 700, fontFamily: "'Barlow Condensed',sans-serif", letterSpacing: 1 }}>{r}</div>
                ))}
              </div>
            </div>
            {detalhe.notas && <div style={{ marginTop: 16, background: "rgba(255,255,255,.03)", borderRadius: 8, padding: 14 }}>
              <div style={{ color: C.sky, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>Notas</div>
              <p style={{ color: "rgba(255,255,255,.7)", fontSize: 13, lineHeight: 1.7 }}>{detalhe.notas}</p>
            </div>}
            <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              {detalhe.whatsapp && <a href={`https://wa.me/${detalhe.whatsapp.replace(/\D/g,"")}`} target="_blank" rel="noreferrer" className="btn btn-sm" style={{ background: "#25D366", color: "white", textDecoration: "none" }}>💬 WhatsApp</a>}
              {detalhe.email && <a href={`mailto:${detalhe.email}`} className="btn btn-sm btn-outline" style={{ textDecoration: "none" }}>✉️ E-mail</a>}
            </div>
          </div>

          {/* Registrar atividade + histórico */}
          <div>
            <div className="glass" style={{ borderRadius: 12, padding: 20, marginBottom: 16 }}>
              <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16, color: C.sky }}>📝 Registrar Atividade</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <Campo label="Tipo de Contato">
                  <select className="input" value={novaAtividade.tipo} onChange={e => setNovaAtividade({ ...novaAtividade, tipo: e.target.value })}>
                    {["WhatsApp","Ligação","E-mail","Reunião","Instagram","Outro"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </Campo>
                <Campo label="Próxima Ação (data)">
                  <input className="input" type="date" value={novaAtividade.proximaAcao} onChange={e => setNovaAtividade({ ...novaAtividade, proximaAcao: e.target.value })} />
                </Campo>
              </div>
              <Campo label="O que foi discutido / próximo passo">
                <textarea className="input" rows={3} value={novaAtividade.notas} onChange={e => setNovaAtividade({ ...novaAtividade, notas: e.target.value })} placeholder="Ex: Confirmou interesse em André Costa. Pediu vídeos..." />
              </Campo>
              <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={registrarAtividade}>SALVAR ATIVIDADE</button>
            </div>

            <div className="glass" style={{ borderRadius: 12, padding: 20 }}>
              <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16, color: C.sky }}>📋 Histórico</div>
              {atividadesContato.length === 0 && <div style={{ color: C.gray, fontSize: 13 }}>Nenhuma atividade registrada ainda.</div>}
              {atividadesContato.map(a => (
                <div key={a.id} className="timeline-item">
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 16 }}>{{ "WhatsApp":"💬","Ligação":"📞","E-mail":"✉️","Reunião":"🤝","Instagram":"📷" }[a.tipo] || "📝"}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 12, color: C.sky, letterSpacing: 1, textTransform: "uppercase" }}>{a.tipo}</span>
                        <span style={{ color: C.gray, fontSize: 11 }}>{formatarData(a.data)}</span>
                      </div>
                      <p style={{ color: "rgba(255,255,255,.7)", fontSize: 13, lineHeight: 1.6 }}>{a.notas}</p>
                      {a.proximaAcao && <div style={{ marginTop: 6, color: C.amber, fontSize: 12 }}>→ Próximo passo: {a.proximaAcao}</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {modal && (
          <Modal titulo="EDITAR CONTATO" onFechar={() => setModal(null)}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <F label="Nome" campo="nome" /><F label="Clube" campo="clube" />
              <F label="País" campo="pais" /><F label="Liga" campo="liga" />
              <F label="Cargo/Função" campo="cargo" /><F label="Telefone" campo="telefone" />
              <F label="WhatsApp" campo="whatsapp" /><F label="E-mail" campo="email" tipo="email" />
              <F label="Instagram/LinkedIn" campo="instagram" /><F label="Tipo de Jogadores Necessários" campo="necessidades" />
              <F label="Próximo Follow-up" campo="proximoFollowUp" tipo="date" />
              <F label="Relacionamento" campo="relacionamento" opcoes={["Frio","Morno","Forte","Muito Importante"]} />
              <F label="Status" campo="status" opcoes={["Novo Contato","Relacionamento Ativo","Follow-up Necessário","Aguardando Resposta","Contato Importante"]} />
            </div>
            <div style={{ marginTop: 14 }}><Campo label="Notas / Preferências"><textarea className="input" value={form.notas || ""} onChange={e => setForm({ ...form, notas: e.target.value })} /></Campo></div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button className="btn btn-primary" onClick={salvar}>SALVAR</button>
              <button className="btn btn-outline" onClick={() => setModal(null)}>CANCELAR</button>
            </div>
          </Modal>
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 26, letterSpacing: 2 }}>CRM — CONTATOS DE CLUBES</h2>
          <p style={{ color: C.gray, fontSize: 13 }}>{filtrado.length} contatos</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <BtnExportar onClick={() => exportarCSV(filtrado, [
            { key: "nome", label: "Nome" },
            { key: "clube", label: "Clube" },
            { key: "pais", label: "País" },
            { key: "liga", label: "Liga" },
            { key: "cargo", label: "Cargo" },
            { key: "telefone", label: "Telefone" },
            { key: "whatsapp", label: "WhatsApp" },
            { key: "email", label: "E-mail" },
            { key: "instagram", label: "Instagram" },
            { key: "relacionamento", label: "Relacionamento" },
            { key: "ultimoContato", label: "Último Contato" },
            { key: "proximoFollowUp", label: "Próximo Follow-up" },
            { key: "necessidades", label: "Jogadores que Busca" },
            { key: "status", label: "Status" },
            { key: "notas", label: "Notas" },
          ], "crm_clubes_royal_pro")} />
          <button className="btn btn-primary btn-sm" onClick={abrirNovo}>＋ Adicionar Contato</button>
        </div>
      </div>
      {/* Follow-ups de hoje no CRM */}
      {contatos.filter(c => isHoje(c.proximoFollowUp) || isVencido(c.proximoFollowUp)).length > 0 && (
        <div className="alert-hoje" style={{ marginBottom: 16 }}>
          <div style={{ color: C.amber, fontWeight: 600, fontSize: 14, marginBottom: 8 }}>⏰ Contatos para follow-up hoje / vencidos:</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {contatos.filter(c => isHoje(c.proximoFollowUp) || isVencido(c.proximoFollowUp)).map(c => (
              <button key={c.id} className="btn btn-sm" style={{ background: "rgba(245,158,11,.15)", color: C.amber, border: "1px solid rgba(245,158,11,.3)" }} onClick={() => setDetalhe(c)}>
                {c.nome} — {c.clube}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Filtros */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <input className="input" placeholder="Buscar por nome, clube, liga..." value={busca} onChange={e => setBusca(e.target.value)} style={{ paddingLeft: 36 }} />
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.gray }}>🔍</span>
        </div>
        <select className="input" style={{ width: "auto", minWidth: 170 }} value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)}>
          {statusOpcoes.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="input" style={{ width: "auto", minWidth: 140 }} value={filtroRel} onChange={e => setFiltroRel(e.target.value)}>
          {relOpcoes.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      {/* Lista */}
      <div style={{ display: "grid", gap: 12 }}>
        {filtrado.map(c => (
          <div key={c.id} className="glass" style={{ borderRadius: 12, padding: 18, cursor: "pointer", transition: "all .25s" }} onClick={() => setDetalhe(c)}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              <div className="avatar" style={{ width: 46, height: 46, fontSize: 20 }}>{c.bandeira}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
                  <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 17 }}>{c.nome}</span>
                  <span style={{ color: C.gray, fontSize: 13 }}>{c.cargo}</span>
                </div>
                <div style={{ color: C.sky, fontSize: 13 }}>{c.clube} · {c.liga}</div>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: C.gray, fontSize: 10, letterSpacing: 1, textTransform: "uppercase" }}>Follow-up</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: isVencido(c.proximoFollowUp) ? C.red : isHoje(c.proximoFollowUp) ? C.amber : "rgba(255,255,255,.8)" }}>{formatarData(c.proximoFollowUp)}</div>
                </div>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: corRelacionamento(c.relacionamento), flexShrink: 0 }} title={c.relacionamento} />
                <BadgeStatus status={c.status} />
                <div style={{ display: "flex", gap: 4 }} onClick={e => e.stopPropagation()}>
                  <button className="btn-icon" onClick={() => abrirEditar(c)}>✏️</button>
                  <button className="btn-icon" onClick={() => excluir(c.id)} style={{ color: C.red }}>🗑️</button>
                </div>
              </div>
            </div>
            {c.necessidades && <div style={{ marginTop: 10, color: C.gray, fontSize: 12 }}>🎯 Busca: <span style={{ color: "rgba(255,255,255,.7)" }}>{c.necessidades}</span></div>}
          </div>
        ))}
        {filtrado.length === 0 && <div style={{ color: C.gray, textAlign: "center", padding: 40 }}>Nenhum contato encontrado.</div>}
      </div>
      {modal !== null && (
        <Modal titulo="ADICIONAR CONTATO" onFechar={() => setModal(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <F label="Nome" campo="nome" /><F label="Clube" campo="clube" />
            <F label="País" campo="pais" /><F label="Liga" campo="liga" />
            <F label="Cargo/Função" campo="cargo" /><F label="Telefone" campo="telefone" />
            <F label="WhatsApp" campo="whatsapp" /><F label="E-mail" campo="email" tipo="email" />
            <F label="Instagram/LinkedIn" campo="instagram" /><F label="Tipo de Jogadores Necessários" campo="necessidades" />
            <F label="Próximo Follow-up" campo="proximoFollowUp" tipo="date" />
            <F label="Relacionamento" campo="relacionamento" opcoes={["Frio","Morno","Forte","Muito Importante"]} />
            <F label="Status" campo="status" opcoes={["Novo Contato","Relacionamento Ativo","Follow-up Necessário","Aguardando Resposta","Contato Importante"]} />
          </div>
          <div style={{ marginTop: 14 }}><Campo label="Notas / Preferências"><textarea className="input" value={form.notas || ""} onChange={e => setForm({ ...form, notas: e.target.value })} /></Campo></div>
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button className="btn btn-primary" onClick={salvar}>SALVAR</button>
            <button className="btn btn-outline" onClick={() => setModal(null)}>CANCELAR</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// MÓDULO FOLLOW-UPS
// ============================================================
const ModuloFollowUps = () => {
  const [followUps, setFollowUps] = useState(dadosFollowUps);
  const [modal, setModal] = useState(null);
  const [notaConcluir, setNotaConcluir] = useState({ nota: "", proxData: "" });

  const vencidos = followUps.filter(f => f.status === "Pendente" && isVencido(f.vencimento));
  const hojeList = followUps.filter(f => f.status === "Pendente" && isHoje(f.vencimento));
  const semanaList = followUps.filter(f => f.status === "Pendente" && f.vencimento > hoje && f.vencimento <= "2026-05-17");

  const concluir = (f) => { setModal(f); setNotaConcluir({ nota: "", proxData: "" }); };
  const confirmarConcluir = () => {
    setFollowUps(followUps.map(f => f.id === modal.id ? { ...f, status: "Concluído" } : f));
    if (notaConcluir.proxData) {
      setFollowUps(prev => [...prev.map(f => f.id === modal.id ? { ...f, status: "Concluído" } : f), { id: Date.now(), contato: modal.contato, clube: modal.clube, motivo: "Follow-up agendado", vencimento: notaConcluir.proxData, notas: notaConcluir.nota, status: "Pendente", tipo: modal.tipo }]);
    }
    setModal(null);
  };

  const Secao = ({ titulo, lista, cor, cls }) => (
    lista.length > 0 && (
      <div style={{ marginBottom: 24 }}>
        <div className={cls} style={{ marginBottom: 12 }}>
          <div style={{ color: cor, fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{titulo} ({lista.length})</div>
          <div style={{ display: "grid", gap: 8 }}>
            {lista.map(f => (
              <div key={f.id} style={{ background: "rgba(255,255,255,.03)", borderRadius: 8, padding: "12px 16px", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{f.contato} <span style={{ color: C.gray, fontWeight: 400, fontSize: 12 }}>— {f.clube}</span></div>
                  <div style={{ color: "rgba(255,255,255,.6)", fontSize: 12, marginTop: 2 }}>{f.motivo}</div>
                  {f.notas && <div style={{ color: C.gray, fontSize: 11, marginTop: 4 }}>{f.notas}</div>}
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span className="badge" style={{ background: `${cor}20`, color: cor, border: `1px solid ${cor}30` }}>{formatarData(f.vencimento)}</span>
                  <span className="badge" style={{ background: "rgba(255,255,255,.05)", color: C.gray, border: "1px solid rgba(255,255,255,.08)" }}>{f.tipo}</span>
                  <button className="btn btn-sm btn-primary" onClick={() => concluir(f)}>✓ Feito</button>
                  <button className="btn btn-sm btn-outline" onClick={() => setFollowUps(followUps.map(fu => fu.id === f.id ? { ...fu, status: "Adiado" } : fu))}>Adiar</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );

  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 26, letterSpacing: 2 }}>FOLLOW-UPS & LEMBRETES</h2>
        <p style={{ color: C.gray, fontSize: 13 }}>{followUps.filter(f => f.status === "Pendente").length} pendentes</p>
      </div>
      <Secao titulo="🔴 VENCIDOS" lista={vencidos} cor={C.red} cls="alert-vencido" />
      <Secao titulo="🟡 PARA HOJE" lista={hojeList} cor={C.amber} cls="alert-hoje" />
      <Secao titulo="🔵 ESTA SEMANA" lista={semanaList} cor={C.sky} cls="alert-semana" />
      {vencidos.length === 0 && hojeList.length === 0 && semanaList.length === 0 && (
        <div style={{ textAlign: "center", padding: 60, color: C.gray }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
          <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 24, letterSpacing: 2, marginBottom: 8 }}>TUDO EM DIA!</div>
          <p>Nenhum follow-up pendente no momento.</p>
        </div>
      )}
      {modal && (
        <Modal titulo="MARCAR COMO CONCLUÍDO" onFechar={() => setModal(null)}>
          <p style={{ color: "rgba(255,255,255,.7)", marginBottom: 20, fontSize: 14 }}>Follow-up com <strong>{modal.contato}</strong> — {modal.clube}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Campo label="O que foi discutido / resultado">
              <textarea className="input" value={notaConcluir.nota} onChange={e => setNotaConcluir({ ...notaConcluir, nota: e.target.value })} placeholder="Resumo da conversa..." rows={3} />
            </Campo>
            <Campo label="Agendar próximo follow-up (opcional)">
              <input className="input" type="date" value={notaConcluir.proxData} onChange={e => setNotaConcluir({ ...notaConcluir, proxData: e.target.value })} />
            </Campo>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button className="btn btn-primary" onClick={confirmarConcluir}>CONFIRMAR</button>
            <button className="btn btn-outline" onClick={() => setModal(null)}>CANCELAR</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// MÓDULO HISTÓRICO DE ATIVIDADES
// ============================================================
const ModuloAtividades = () => {
  const [atividades, setAtividades] = useState(dadosAtividades);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ tipo: "WhatsApp", contato: "", clube: "", notas: "", proximaAcao: "", feitorPor: "Admin" });

  const salvar = () => {
    if (!form.contato || !form.notas) return;
    setAtividades([{ ...form, id: Date.now(), data: hoje }, ...atividades]);
    setForm({ tipo: "WhatsApp", contato: "", clube: "", notas: "", proximaAcao: "", feitorPor: "Admin" });
    setModal(false);
  };

  const tipoIco = { "WhatsApp": "💬", "Ligação": "📞", "E-mail": "✉️", "Reunião": "🤝", "Instagram": "📷", "Outro": "📝" };

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 26, letterSpacing: 2 }}>HISTÓRICO DE ATIVIDADES</h2>
          <p style={{ color: C.gray, fontSize: 13 }}>{atividades.length} registros</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <BtnExportar onClick={() => exportarCSV(atividades, [
            { key: "data", label: "Data" },
            { key: "tipo", label: "Tipo" },
            { key: "contato", label: "Contato" },
            { key: "clube", label: "Clube" },
            { key: "feitorPor", label: "Feito Por" },
            { key: "notas", label: "Notas" },
            { key: "proximaAcao", label: "Próxima Ação" },
          ], "atividades_royal_pro")} />
          <button className="btn btn-primary btn-sm" onClick={() => setModal(true)}>＋ Registrar Atividade</button>
        </div>
      </div>
      <div style={{ display: "grid", gap: 12 }}>
        {atividades.map(a => (
          <div key={a.id} className="glass" style={{ borderRadius: 12, padding: 20 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "rgba(125,185,232,.1)", border: "1px solid rgba(125,185,232,.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{tipoIco[a.tipo]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 6 }}>
                  <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 16 }}>{a.contato}</span>
                  <span style={{ color: C.gray, fontSize: 13 }}>— {a.clube}</span>
                  <span className="badge" style={{ background: "rgba(125,185,232,.1)", color: C.sky, border: "1px solid rgba(125,185,232,.2)" }}>{a.tipo}</span>
                  <span style={{ color: C.gray, fontSize: 12 }}>📅 {formatarData(a.data)}</span>
                  <span style={{ color: C.gray, fontSize: 12 }}>👤 {a.feitorPor}</span>
                </div>
                <p style={{ color: "rgba(255,255,255,.75)", fontSize: 14, lineHeight: 1.7 }}>{a.notas}</p>
                {a.proximaAcao && <div style={{ marginTop: 8, color: C.amber, fontSize: 13 }}>→ Próximo passo: {a.proximaAcao}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>
      {modal && (
        <Modal titulo="REGISTRAR ATIVIDADE" onFechar={() => setModal(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Campo label="Contato"><input className="input" value={form.contato} onChange={e => setForm({ ...form, contato: e.target.value })} placeholder="Nome da pessoa" /></Campo>
            <Campo label="Clube"><input className="input" value={form.clube} onChange={e => setForm({ ...form, clube: e.target.value })} placeholder="Nome do clube" /></Campo>
            <Campo label="Tipo de Atividade">
              <select className="input" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
                {["WhatsApp","Ligação","E-mail","Reunião","Instagram","Outro"].map(t => <option key={t}>{t}</option>)}
              </select>
            </Campo>
            <Campo label="Feito por"><input className="input" value={form.feitorPor} onChange={e => setForm({ ...form, feitorPor: e.target.value })} /></Campo>
            <Campo label="Próxima Ação (data)"><input className="input" type="date" value={form.proximaAcao} onChange={e => setForm({ ...form, proximaAcao: e.target.value })} /></Campo>
          </div>
          <div style={{ marginTop: 14 }}>
            <Campo label="O que foi discutido / próximos passos">
              <textarea className="input" rows={4} value={form.notas} onChange={e => setForm({ ...form, notas: e.target.value })} placeholder="Resumo completo da conversa..." />
            </Campo>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button className="btn btn-primary" onClick={salvar}>SALVAR</button>
            <button className="btn btn-outline" onClick={() => setModal(false)}>CANCELAR</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// SIDEBAR INTERNA
// ============================================================
const Sidebar = ({ paginaAtiva, irPara, nomeUsuario, onLogout }) => {
  const vencidos = dadosFollowUps.filter(f => f.status === "Pendente" && isVencido(f.vencimento)).length;
  const hojeQt = dadosFollowUps.filter(f => f.status === "Pendente" && isHoje(f.vencimento)).length;
  const urgentes = vencidos + hojeQt;

  const links = [
    { p: "dashboard", l: "Dashboard", ico: "📊" },
    { p: "jogadores-int", l: "Jogadores", ico: "👤" },
    { p: "prospectos", l: "Prospectos", ico: "🔭" },
    { p: "crm", l: "CRM — Clubes", ico: "🏟️" },
    { p: "followups", l: "Follow-ups", ico: "⏰", badge: urgentes },
    { p: "atividades", l: "Atividades", ico: "📋" },
  ];

  return (
    <div style={{ width: 220, minHeight: "100vh", background: C.navyDk, borderRight: "1px solid rgba(125,185,232,.08)", display: "flex", flexDirection: "column", flexShrink: 0, position: "sticky", top: 0, height: "100vh", overflowY: "auto" }}>
      <div style={{ padding: "18px 16px", borderBottom: "1px solid rgba(125,185,232,.08)" }}>
        <Logo size={28} />
      </div>
      <div style={{ padding: "12px 10px", flex: 1 }}>
        {links.map(lk => (
          <div key={lk.p} className={`sidebar-link ${paginaAtiva === lk.p ? "active" : ""}`} onClick={() => irPara(lk.p)}>
            <span style={{ fontSize: 16 }}>{lk.ico}</span>
            <span style={{ flex: 1 }}>{lk.l}</span>
            {lk.badge > 0 && <span style={{ background: C.red, color: "white", borderRadius: 10, padding: "1px 7px", fontSize: 11, fontWeight: 700 }}>{lk.badge}</span>}
          </div>
        ))}
      </div>
      <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(125,185,232,.08)" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10, padding: "8px 12px" }}>
          <div className="avatar" style={{ fontSize: 13 }}>👤</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{nomeUsuario}</div>
            <div style={{ fontSize: 11, color: C.gray }}>Admin</div>
          </div>
        </div>
        <div className="sidebar-link" onClick={onLogout} style={{ color: C.red }}>
          <span style={{ fontSize: 16 }}>🚪</span><span>Sair</span>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TOP BAR INTERNA
// ============================================================
const TopBar = ({ titulo, irParaSite }) => (
  <div style={{ height: 56, background: C.navyDk, borderBottom: "1px solid rgba(125,185,232,.08)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", position: "sticky", top: 0, zIndex: 100 }}>
    <div>
      <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: 20, letterSpacing: 2 }}>{titulo}</div>
    </div>
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <button className="btn btn-sm btn-outline" onClick={irParaSite}>🌐 Site Público</button>
      <div style={{ position: "relative" }}>
        <span style={{ fontSize: 20 }}>🔔</span>
        <div className="notif" />
      </div>
    </div>
  </div>
);


// ============================================================
// APP PRINCIPAL — Site V1 + Área Interna V2
// ============================================================
export default function App() {
  const [tela, setTela]         = useState("site");
  const [paginaSite, setPaginaSite] = useState("home");
  const [paginaInterna, setPaginaInterna] = useState("dashboard");

  const titulos = {
    dashboard:      "PAINEL GERAL",
    "jogadores-int":"JOGADORES DA AGÊNCIA",
    prospectos:     "PROSPECTOS",
    crm:            "CRM — CONTATOS DE CLUBES",
    followups:      "FOLLOW-UPS & LEMBRETES",
    atividades:     "HISTÓRICO DE ATIVIDADES",
  };

  const login  = () => { setTela("interno"); setPaginaInterna("dashboard"); };
  const logout = () => { setTela("site"); setPaginaSite("home"); };

  // ── LOGIN ──
  if (tela === "login") return (
    <>
      <style>{css}</style>
      <style>{CSS}</style>
      <Login onLogin={login} />
    </>
  );

  // ── SITE PÚBLICO V1 ──
  if (tela === "site") return (
    <>
      <style>{css}</style>
      <PublicNav
        activePage={paginaSite}
        setActivePage={setPaginaSite}
        onLoginClick={() => setTela("login")}
      />
      {paginaSite === "home"           && <HomePage setActivePage={setPaginaSite} />}
      {paginaSite === "public-players" && <PublicPlayersPage />}
      {paginaSite === "contact"        && <ContactPage />}
      {(paginaSite === "about" || paginaSite === "services" || paginaSite === "news") && (
        <div style={{ paddingTop: 80, minHeight: "100vh", background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 72, marginBottom: 20 }}>{paginaSite === "about" ? "🏆" : paginaSite === "services" ? "🎯" : "📰"}</div>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 36, letterSpacing: 3, marginBottom: 10, color: "white" }}>
              {paginaSite === "about" ? "SOBRE A AGÊNCIA" : paginaSite === "services" ? "NOSSOS SERVIÇOS" : "NOTÍCIAS"}
            </div>
            <div style={{ color: COLORS.gray, fontSize: 15 }}>Em breve</div>
          </div>
        </div>
      )}
    </>
  );

  // ── ÁREA INTERNA V2 ──
  return (
    <>
      <style>{css}</style>
      <style>{CSS}</style>
      <div style={{ display: "flex", minHeight: "100vh", background: C.dark }}>
        <Sidebar paginaAtiva={paginaInterna} irPara={setPaginaInterna} nomeUsuario="Admin Royal Pro" onLogout={logout} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, overflowX: "hidden" }}>
          <TopBar titulo={titulos[paginaInterna]} irParaSite={() => setTela("site")} />
          <div style={{ flex: 1, overflowY: "auto" }}>
            {paginaInterna === "dashboard"     && <Dashboard irPara={setPaginaInterna} />}
            {paginaInterna === "jogadores-int" && <ModuloJogadores />}
            {paginaInterna === "prospectos"    && <ModuloProspectos />}
            {paginaInterna === "crm"           && <ModuloCRM />}
            {paginaInterna === "followups"     && <ModuloFollowUps />}
            {paginaInterna === "atividades"    && <ModuloAtividades />}
          </div>
        </div>
      </div>
    </>
  );
}
