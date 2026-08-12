// COMPLETE EVENTS DATA
const eventsData = [
  // ================= 7 TECHNICAL CLUBS =================
  {
    id: "evt-tech-1",
    title: "CodeChef Chapter Hackathon",
    club: "BitGuild Coding Club",
    clubId: "CODE-T-2026-27/1",
    category: "technical",
    type: "team",
    maxMembers: 4,
    fee: "₹35 / Team",
    description: "24-hour coding marathon where teams build innovative software solutions.",
    date: "15 Oct 2026 | 10:00 AM",
    venue: "Lab 1 & 2, CS Block",
    about: "A flagship 24-hour hackathon designed to test real-world problem solving, product thinking, and rapid development capabilities using modern tech stacks.",
    rounds: [
      "Round 1 (Ideation & PPT Pitch): 10-minute presentation of prototype architecture.",
      "Round 2 (Build & Code Phase): 20 hours continuous hacking with mentor checkpoints.",
      "Final Round (Live Demo & Jury Evaluation): Project demonstration in front of industry judges."
    ],
    prizes: ["🥇 1st Prize: ₹5,000 + Winner Trophy", "🥈 2nd Prize: ₹3,000 + Certificate"],
    rules: ["Team size: Exactly up to 4 members.", "All code must be written during the hackathon period."],
    eligibility: "Open to B.Tech / MCA students across all years.",
    coordinators: ["Rohan Sharma: 9876543210", "Priya Singh: 9123456789"]
  },
  {
    id: "evt-tech-2",
    title: "Bug Smash & Debugging Challenge",
    club: "Software Development Club",
    clubId: "DEVO-T-2026-27/2",
    category: "technical",
    type: "solo",
    maxMembers: 1,
    fee: "Free",
    description: "Find and fix hidden logic, syntax, and memory-leak bugs within 60 minutes.",
    date: "16 Oct 2026 | 02:00 PM",
    venue: "Software Engineering Lab",
    about: "Emulates real-world software maintenance environments. Isolate, repair, and optimize broken codebases.",
    rounds: ["Round 1: 15-min syntax blitz quiz.", "Round 2: 45-min hands-on logic debugging."],
    prizes: ["🥇 1st Prize: ₹1,500 + Certificate", "🥈 2nd Prize: ₹1,000"],
    rules: ["Individual entry.", "Allowed languages: C++, Java, Python 3."],
    eligibility: "Open to 1st, 2nd & 3rd year students.",
    coordinators: ["Aman Verma: 9988776655", "Neha Gupta: 9765432109"]
  },
  {
    id: "evt-tech-3",
    title: "AI Prompt Engineering Battle",
    club: "Dataverse DS & AI Club",
    clubId: "AIDT-T-2026-27/3",
    category: "technical",
    type: "solo",
    maxMembers: 1,
    fee: "Free",
    description: "Craft accurate AI prompts to solve complex tasks and generate specific outputs.",
    date: "18 Oct 2026 | 11:30 AM",
    venue: "AI Center of Excellence",
    about: "Test your skill in zero-shot, few-shot, and system prompt formatting to guide LLMs.",
    rounds: ["Round 1: Logic puzzles via system prompts.", "Round 2: Schema output precision matching."],
    prizes: ["🏆 Winner Certificate + AI Tools Subscription Vouchers"],
    rules: ["Individual entry.", "Standard LLM interfaces will be provided on-site."],
    eligibility: "Open to all registered ABESEC students.",
    coordinators: ["Vikramaditya: 9811002233", "Shreya Rai: 9822114455"]
  },
  {
    id: "evt-tech-4",
    title: "Valorant & E-Gaming Showdown",
    club: "Arcade AR/VR & E-Gaming Club",
    clubId: "ARVR-T-2026-27/4",
    category: "technical",
    type: "team",
    maxMembers: 4,
    fee: "₹40 / Team",
    description: "4v4 tactical shooter tournament fighting through knockout brackets.",
    date: "20 Oct 2026 | 01:00 PM",
    venue: "E-Sports Arena / Seminar Hall A",
    about: "High-adrenaline 4v4 tactical FPS contest on custom campus LAN servers.",
    rounds: ["Qualifier Round: Single elimination Knockouts.", "Finals: Best-of-3 map battle."],
    prizes: ["🏆 Champion Trophy + Cash Prize ₹2,500"],
    rules: ["Strictly 4 players per team.", "No toxicity or exploits."],
    eligibility: "Open to all branches.",
    coordinators: ["Siddharth Malhotra: 9877112233", "Kabir Das: 9899332211"]
  },
  {
    id: "evt-tech-5",
    title: "Capture The Flag (CTF) Cyber Hunt",
    club: "CyberX Security Club",
    clubId: "CYBR-T-2026-27/5",
    category: "technical",
    type: "team",
    maxMembers: 3,
    fee: "Free",
    description: "Solve web vulnerability, cryptography, and reverse engineering challenges.",
    date: "22 Oct 2026 | 11:00 AM",
    venue: "Network & Cyber Lab",
    about: "Jeopardy-style CTF challenge covering web exploitation, forensics, and binary analysis.",
    rounds: ["Single Phase (3 Hours): Real-time leaderboard flag capture."],
    prizes: ["🏆 Cybersecurity Champ Shield + Vouchers"],
    rules: ["Teams strictly of 3 members.", "Attacking target servers outside sandbox leads to ban."],
    eligibility: "All years permitted.",
    coordinators: ["Aditya Saxena: 9833221100", "Simran Kaur: 9844332211"]
  },
  {
    id: "evt-tech-6",
    title: "RoboWars & Obstacle Rush",
    club: "Robotics & IoT Club",
    clubId: "ROBO-T-2026-27/6",
    category: "technical",
    type: "team",
    maxMembers: 4,
    fee: "₹50 / Team",
    description: "Wired/wireless bots navigate brutal obstacle arenas and fight for arena dominance.",
    date: "25 Oct 2026 | 10:00 AM",
    venue: "Main Ground Pavilion",
    about: "Design custom bots under weight constraints to clear terrain hazards and push opponent bots out.",
    rounds: ["Round 1: Obstacle Time Trial.", "Round 2: Head-to-Head Robo Arena Battle."],
    prizes: ["🏆 Best Bot Builder Trophy + Cash ₹4,000"],
    rules: ["Teams strictly of 4 members.", "Bot weight limit: 5kg max."],
    eligibility: "Engineering students only.",
    coordinators: ["Karan Patel: 9855443322", "Deepak Joshi: 9866543210"]
  },
  {
    id: "evt-tech-7",
    title: "Web3 DApp & Smart Contract Sprint",
    club: "Web3 & Blockchain Club",
    clubId: "W3BC-T-2026-27/7",
    category: "technical",
    type: "team",
    maxMembers: 4,
    fee: "Free",
    description: "Build decentralized applications (dApps) on Ethereum testnets.",
    date: "27 Oct 2026 | 02:00 PM",
    venue: "Innovation Lab 3",
    about: "Develop smart contracts using Solidity/Rust for DeFi, NFTs, or decentralized identity.",
    rounds: ["Round 1: Smart contract deployment.", "Round 2: Frontend integration demo."],
    prizes: ["🏆 Web3 Innovator Trophy + Crypto Swag Bags"],
    rules: ["Teams strictly of 4 members.", "Deployments must be on public testnets."],
    eligibility: "Open to all students.",
    coordinators: ["Aayush Rastogi: 9877001122", "Ananya Roy: 9888112233"]
  },

  // ================= 12 CULTURAL CLUBS =================
  {
    id: "evt-cult-1",
    title: "Canvas & Poster Art Competition",
    club: "KALAKRIT CLUB",
    clubId: "CC/26-27/01",
    category: "cultural",
    type: "solo",
    maxMembers: 1,
    fee: "Free",
    description: "Express social or tech themes through painting and live canvas sketching.",
    date: "15 Oct 2026 | 02:00 PM",
    venue: "Central Drawing Hall",
    about: "Unleash artistic vision through oil, acrylic, or charcoal shading on live canvas.",
    rounds: ["Single Live Round (2 Hours): Live painting creation."],
    prizes: ["🥇 1st Prize: Art Kit + Trophy + Certificate"],
    rules: ["Canvas sheets provided; bring your own colors."],
    eligibility: "Open to all college students.",
    coordinators: ["Sanya Malhotra: 9811998877", "Varun Dhawan: 9822887766"]
  },
  {
    id: "evt-cult-2",
    title: "Voice of ABESEC (Singing Battle)",
    club: "Swarang (Music Club)",
    clubId: "CC/26-27/02",
    category: "cultural",
    type: "solo",
    maxMembers: 1,
    fee: "Free",
    description: "Solo vocal performance competition spanning Classical, Western, and Bollywood.",
    date: "16 Oct 2026 | 03:00 PM",
    venue: "Main Auditorium",
    about: "Showcase your vocal pitch, range, and rhythm in front of professional musical judges.",
    rounds: ["Round 1: 2-minute Unplugged Audition.", "Round 2: Live Stage Performance with backing track."],
    prizes: ["🏆 Best Vocalist Trophy + Studio Recording Voucher"],
    rules: ["Track must be submitted 2 hours before the event."],
    eligibility: "Open to all students.",
    coordinators: ["Rahul Deshmukh: 9811223344", "Megha Kapoor: 9822334455"]
  },
  {
    id: "evt-cult-3",
    title: "Street Crew Dance Battle",
    club: "Footworkz (Dance Club)",
    clubId: "CC/26-27/03",
    category: "cultural",
    type: "team",
    maxMembers: 4,
    fee: "₹30 / Team",
    description: "High-voltage crew dance battle featuring Hip-Hop, Popping, and Contemporary.",
    date: "18 Oct 2026 | 04:00 PM",
    venue: "Open Air Stage",
    about: "Bring your group choreography and synchronized dance energy to dominate the stage.",
    rounds: ["Round 1: Group Choreography (4 mins).", "Round 2: 1v1 Crew Faceoff."],
    prizes: ["🏆 Best Crew Trophy + Cash ₹3,000"],
    rules: ["Teams strictly of 4 members.", "Props allowed with prior notice."],
    eligibility: "Open to all college students.",
    coordinators: ["Aryan Khan: 9833445566", "Tina Datta: 9844556677"]
  },
  {
    id: "evt-cult-4",
    title: "Clean Campus & Eco-Drive Contest",
    club: "ECO-NSS Club 'Not me but you'",
    clubId: "CC/26-27/04",
    category: "cultural",
    type: "team",
    maxMembers: 3,
    fee: "₹30 / Team",
    description: "Present sustainable eco-friendly models or lead campus awareness drives.",
    date: "21 Oct 2026 | 09:30 AM",
    venue: "ABESEC Lawn",
    about: "Focused on zero-waste solutions, plastic recycling ideas, and green initiatives.",
    rounds: ["Round 1: 5-minute presentation in front of Green Cell Panel."],
    prizes: ["🏆 Eco-Warrior Trophy + Green Innovation Grant"],
    rules: ["Teams strictly of 3 members."],
    eligibility: "Open to all undergraduate courses.",
    coordinators: ["Rajkummar Rao: 9811445566", "Bhumi Pednekar: 9811556677"]
  },
  {
    id: "evt-cult-5",
    title: "Campus Photo Walk & Lens Battle",
    club: "Lumiere (Photography Club)",
    clubId: "CC/26-27/05",
    category: "cultural",
    type: "solo",
    maxMembers: 1,
    fee: "Free",
    description: "Capture candid campus moments, architectural angles, and light interplay.",
    date: "22 Oct 2026 | 10:00 AM",
    venue: "Campus Wide",
    about: "On-spot theme-based photography challenge testing composition, lighting, and story.",
    rounds: ["Single Round: Submit 2 unedited RAW/JPEG clicks based on theme released at 10 AM."],
    prizes: ["🏆 Best Shutterbug Trophy + Camera Gear Coupons"],
    rules: ["DSLR and Smartphone entries judged in separate sub-categories."],
    eligibility: "Open to all students.",
    coordinators: ["Kunal Verma: 9855667788", "Riya Sen: 9866778899"]
  },
  {
    id: "evt-cult-6",
    title: "Nukkad Natak & Street Play",
    club: "Samvaad (Theatre Society)",
    clubId: "CC/26-27/06",
    category: "cultural",
    type: "team",
    maxMembers: 4,
    fee: "₹35 / Team",
    description: "High-energy street theater play spreading awareness on social topics.",
    date: "24 Oct 2026 | 01:00 PM",
    venue: "Amphitheatre",
    about: "Samvaad presents the flagship street play competition with dramatic vocal energy.",
    rounds: ["Final Round: 10 to 12-minute live street play in Amphitheatre."],
    prizes: ["🏆 Winner Trophy + Cash Prize ₹3,000", "🎭 Best Actor Award"],
    rules: ["Teams strictly of 4 members.", "Only acoustic instruments allowed."],
    eligibility: "Open to all branches.",
    coordinators: ["Pankaj Tripathi: 9811332211", "Manoj Bajpayee: 9811443322"]
  },
  {
    id: "evt-cult-7",
    title: "Parliamentary Debate Competition",
    club: "Literary & Debating Society",
    clubId: "CC/26-27/07",
    category: "cultural",
    type: "team",
    maxMembers: 3,
    fee: "Free",
    description: "3v3 Asian Parliamentary format debate on current geopolitical and tech topics.",
    date: "25 Oct 2026 | 11:00 AM",
    venue: "Seminar Hall B",
    about: "Test logical structure, rebuttal skills, and persuasive eloquence.",
    rounds: ["Round 1: Motion allotment and 15-min prep.", "Round 2: Final Faceoff."],
    prizes: ["🏆 Best Orator Shield + Books Gift Voucher"],
    rules: ["Teams strictly of 3 speakers.", "No internet during preparation time."],
    eligibility: "Open to all students.",
    coordinators: ["Anand Kumar: 9877889900", "Divya Agarwal: 9888990011"]
  },
  {
    id: "evt-cult-8",
    title: "Ethno-Vogue Cultural Runway",
    club: "Fashion & Styling Club",
    clubId: "CC/26-27/08",
    category: "cultural",
    type: "team",
    maxMembers: 4,
    fee: "₹40 / Team",
    description: "Thematic ramp walk showcasing traditional Indian attire and modern fusion.",
    date: "26 Oct 2026 | 05:00 PM",
    venue: "Main Auditorium Stage",
    about: "Elegance, poise, and costume coordination come together on the glam runway.",
    rounds: ["Single Phase: 5-minute team walk with background music track."],
    prizes: ["🏆 Best Fashion Crew Trophy", "👑 Mr. & Ms. Ethnic Titles"],
    rules: ["Teams strictly of 4 members."],
    eligibility: "Open to all courses.",
    coordinators: ["Manish Sharma: 9899001122", "Kriti Sanon: 9800112233"]
  },
  {
    id: "evt-cult-9",
    title: "Grand Pop Culture & Tech Trivia",
    club: "Quizards (Quiz Club)",
    clubId: "CC/26-27/09",
    category: "cultural",
    type: "team",
    maxMembers: 2,
    fee: "Free",
    description: "Fast-paced quiz covering movies, anime, history, and technology trivia.",
    date: "27 Oct 2026 | 02:00 PM",
    venue: "Audi-2",
    about: "Buzzer-round thrill test for trivia buffs across various domains.",
    rounds: ["Round 1: Written prelims.", "Round 2: Live stage buzzer round."],
    prizes: ["🏆 Quiz Master Trophy + Cash Prize ₹2,000"],
    rules: ["Teams strictly of 2 members."],
    eligibility: "Open to all students.",
    coordinators: ["Gaurav Kapoor: 9811224466", "Aditi Rao: 9822335577"]
  },
  {
    id: "evt-cult-10",
    title: "Rangoli & Installation Art",
    club: "Fine Arts & Craft Club",
    clubId: "CC/26-27/10",
    category: "cultural",
    type: "team",
    maxMembers: 3,
    fee: "Free",
    description: "Create intricate floor rangoli and 3D craft installations using natural colors.",
    date: "28 Oct 2026 | 10:00 AM",
    venue: "CS Block Foyer",
    about: "Transform plain floor spaces into vibrant traditional or modern artistic expressions.",
    rounds: ["Single Round (2.5 Hours): Floor space artwork creation."],
    prizes: ["🏆 Best Craftsmanship Award + Trophy"],
    rules: ["Teams strictly of 3 members.", "Colors and flower petals permitted."],
    eligibility: "Open to all students.",
    coordinators: ["Pooja Hegde: 9833446688", "Siddharth Nigam: 9844557799"]
  },
  {
    id: "evt-cult-11",
    title: "MasterChef ABESEC (Fireless Cooking)",
    club: "Culinary & Food Club",
    clubId: "CC/26-27/11",
    category: "cultural",
    type: "team",
    maxMembers: 2,
    fee: "₹20 / Team",
    description: "Prepare delicious mocktails, salads, and desserts without electric or gas stoves.",
    date: "29 Oct 2026 | 11:30 AM",
    venue: "Cafeteria Terrace",
    about: "Tests taste, presentation, hygiene, and creativity using raw ingredients.",
    rounds: ["Single Round (1 Hour): Recipe preparation & presentation to chef judges."],
    prizes: ["🏆 Culinary King/Queen Shield + Gift Hampers"],
    rules: ["Teams strictly of 2 members.", "Pre-cooked food strictly prohibited."],
    eligibility: "Open to all courses.",
    coordinators: ["Sanjeev Kapoor: 9811667788", "Vikas Khanna: 9822778899"]
  },
  {
    id: "evt-cult-12",
    title: "Arm Wrestling & Fitness Blitz",
    club: "Fitness & Athletics Club",
    clubId: "CC/26-27/12",
    category: "cultural",
    type: "solo",
    maxMembers: 1,
    fee: "Free",
    description: "Test your raw physical strength and endurance in knockout arm-wrestling tables.",
    date: "30 Oct 2026 | 03:00 PM",
    venue: "Sports Complex",
    about: "Weight-category based arm wrestling tournament and pushup endurance challenge.",
    rounds: ["Qualifiers: Knockout table rounds.", "Finals: Best of 3 pins."],
    prizes: ["🏆 Strongest Student Title Trophy + Gym Vouchers"],
    rules: ["Official arm wrestling referee rules applied."],
    eligibility: "Open to all male and female students.",
    coordinators: ["Tiger Shroff: 9833889900", "Mary Kom: 9844990011"]
  }
];

// State Variables
let currentUser = JSON.parse(localStorage.getItem('abesec_user')) || null;
let selectedCategory = '';
let selectedFilter = 'all';
let currentActiveEvent = null;
let isEditing = false;

// DOM Elements
const authSection = document.getElementById('auth-section');
const categorySection = document.getElementById('category-section');
const eventsSection = document.getElementById('events-section');
const currentCategoryTitle = document.getElementById('current-category-title');
const eventsGrid = document.getElementById('events-grid');
const userBadge = document.getElementById('user-badge');
const btnEditProfile = document.getElementById('btn-edit-profile');
const signinForm = document.getElementById('signin-form');

const modalOverlay = document.getElementById('modal-overlay');
const modalEventView = document.getElementById('modal-event-view');
const soloForm = document.getElementById('solo-form');
const teamForm = document.getElementById('team-form');
const modalPassView = document.getElementById('modal-pass-view');

// 1. INIT APP
function initApp() {
    const authHeading = document.getElementById('auth-heading');
    const submitBtn = document.getElementById('signin-submit-btn');
    const btnLogout = document.getElementById('btn-logout'); // Logout button variable

    if (currentUser && currentUser.name) {
        authSection.classList.add('hidden');
        categorySection.classList.remove('hidden');
        eventsSection.classList.add('hidden');
        userBadge.classList.remove('hidden');
        if (btnEditProfile) btnEditProfile.classList.remove('hidden');
        if (btnLogout) btnLogout.classList.remove('hidden'); // Logout button show hoga
        userBadge.innerText = `👤 ${currentUser.name}`;
    } else {
        authSection.classList.remove('hidden');
        categorySection.classList.add('hidden');
        eventsSection.classList.add('hidden');
        userBadge.classList.add('hidden');
        if (btnEditProfile) btnEditProfile.classList.add('hidden');
        if (btnLogout) btnLogout.classList.add('hidden'); // Logout button hide hoga

        if (authHeading) authHeading.innerText = "Student Portal Sign In";
        if (submitBtn) submitBtn.innerText = "Sign In";
    }
}

// 2. EDIT PROFILE
if (btnEditProfile) {
  btnEditProfile.addEventListener('click', () => {
    isEditing = true;
    authSection.classList.remove('hidden');
    categorySection.classList.add('hidden');
    eventsSection.classList.add('hidden');

    document.getElementById('user-name').value = currentUser ? currentUser.name : '';
    document.getElementById('user-admission').value = currentUser ? (currentUser.admission || currentUser.adm || '') : '';

    const authHeading = document.getElementById('auth-heading');
    const submitBtn = document.getElementById('signin-submit-btn');
    if (authHeading) authHeading.innerText = "Edit Profile Details";
    if (submitBtn) submitBtn.innerText = "Save Changes";
  });
}

// 3. SIGNIN / SAVE PROFILE FORM
if (signinForm) {
  signinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('user-name').value.trim();
    const admission = document.getElementById('user-admission').value.trim();

    if (name && admission) {
      currentUser = { name, admission, adm: admission };
      localStorage.setItem('abesec_user', JSON.stringify(currentUser));

      if (isEditing) {
        alert('Profile details updated successfully!');
        isEditing = false;
      }
      initApp();
  
updateHeaderAfterSignIn(document.getElementById("user-name").value);
showToast("Welcome! Signed in successfully.", "success");
    }
  });
}

// Category Navigation
document.getElementById('card-cat-tech')?.addEventListener('click', () => selectCategory('technical'));
document.getElementById('card-cat-cult')?.addEventListener('click', () => selectCategory('cultural'));
document.getElementById('btn-back-cat')?.addEventListener('click', backToCategories);

function selectCategory(cat) {
  selectedCategory = cat;
  categorySection.classList.add('hidden');
  eventsSection.classList.remove('hidden');
  currentCategoryTitle.innerText = cat === 'technical' ? 'Technical Clubs Events (7 Clubs)' : 'Cultural & Non-Tech Events (12 Clubs)';
  renderEvents();
}

function backToCategories() {
  eventsSection.classList.add('hidden');
  categorySection.classList.remove('hidden');
}

// Filters
document.getElementById('btn-filter-all')?.addEventListener('click', () => filterEvents('all'));
document.getElementById('btn-filter-solo')?.addEventListener('click', () => filterEvents('solo'));
document.getElementById('btn-filter-team')?.addEventListener('click', () => filterEvents('team'));

function filterEvents(type) {
  selectedFilter = type;
  ['all', 'solo', 'team'].forEach(t => {
    const btn = document.getElementById(`btn-filter-${t}`);
    if (btn) {
      btn.className = t === type 
        ? "px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 text-slate-950 transition-all" 
        : "px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 text-slate-300 border border-slate-700 transition-all";
    }
  });
  renderEvents();
}

// Render Event Cards
function renderEvents() {
  eventsGrid.innerHTML = '';
  const filtered = eventsData.filter(e => e.category === selectedCategory && (selectedFilter === 'all' || e.type === selectedFilter));

  if (filtered.length === 0) {
    eventsGrid.innerHTML = '<p class="col-span-1 sm:col-span-2 text-slate-400 text-center py-8 text-xs">No events found for this filter.</p>';
    return;
  }

  filtered.forEach(evt => {
    const card = document.createElement('div');
    card.className = "bg-slate-900 border border-amber-500/30 rounded-xl p-4 sm:p-5 shadow-lg flex flex-col justify-between hover:border-amber-500/60 transition-all";
    card.innerHTML = `
      <div>
        <div class="flex flex-wrap justify-between items-start gap-1 mb-2">
          <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase">${evt.type} • ${evt.fee}</span>
          <span class="text-[10px] text-slate-400 font-mono">${evt.clubId}</span>
        </div>
        <h3 class="text-base sm:text-lg font-bold text-white mb-0.5 leading-snug">${evt.title}</h3>
        <p class="text-xs text-amber-300 font-medium mb-2">${evt.club}</p>
        <p class="text-xs text-slate-300 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50 mb-3">${evt.description}</p>
        <div class="text-xs text-slate-300 space-y-1 mb-4">
          <p>📅 <strong>Date:</strong> ${evt.date}</p>
          <p>📍 <strong>Venue:</strong> ${evt.venue}</p>
        </div>
      </div>
      <button onclick="openEventModal('${evt.id}')" class="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 rounded-lg text-xs transition active:scale-[0.98]">
        View Details & Register
      </button>
    `;
    eventsGrid.appendChild(card);
  });
}

// Open Event Modal
function openEventModal(eventId) {
  currentActiveEvent = eventsData.find(e => e.id === eventId);
  
  document.getElementById('modal-event-title').innerText = currentActiveEvent.title;
  document.getElementById('modal-event-club').innerText = `${currentActiveEvent.club} (${currentActiveEvent.clubId})`;
  document.getElementById('modal-fee-badge').innerText = `🏷️ Fee: ${currentActiveEvent.fee}`;
  document.getElementById('modal-event-schedule').innerText = `📅 ${currentActiveEvent.date} | 📍 ${currentActiveEvent.venue}`;
  document.getElementById('modal-event-about').innerText = currentActiveEvent.about;

  const roundsList = document.getElementById('modal-event-rounds');
  roundsList.innerHTML = '';
  currentActiveEvent.rounds.forEach(r => {
    const li = document.createElement('li');
    li.innerText = r;
    roundsList.appendChild(li);
  });

  const prizesList = document.getElementById('modal-event-prizes');
  prizesList.innerHTML = '';
  currentActiveEvent.prizes.forEach(p => {
    const li = document.createElement('li');
    li.innerText = p;
    prizesList.appendChild(li);
  });

  const rulesList = document.getElementById('modal-event-rules');
  rulesList.innerHTML = '';
  currentActiveEvent.rules.forEach(r => {
    const li = document.createElement('li');
    li.innerText = r;
    rulesList.appendChild(li);
  });

  document.getElementById('modal-event-eligibility').innerText = currentActiveEvent.eligibility;
  document.getElementById('modal-event-coordinators').innerText = currentActiveEvent.coordinators.join(' | ');

  modalEventView.classList.remove('hidden');
  soloForm.classList.add('hidden');
  teamForm.classList.add('hidden');
  modalPassView.classList.add('hidden');
  
  // Mobile Responsive Modal Scroll Fix
  modalOverlay.classList.remove('hidden');
  modalOverlay.className = "fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto";
}

// Build Team Registration Form
function buildDynamicTeamForm(maxMembers) {
  const isPaid = currentActiveEvent.fee !== 'Free';

  let fieldsHtml = `
    <div class="mb-3">
      <label class="block text-xs text-slate-300 font-medium mb-1">Team Name</label>
      <input type="text" id="team-name" placeholder="e.g. Cyber Knights" required class="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 text-xs focus:border-amber-500 focus:outline-none">
    </div>
  `;

  for (let i = 1; i <= maxMembers; i++) {
    const isLeader = i === 1;
    const nameVal = isLeader && currentUser ? currentUser.name : '';
    const admVal = isLeader && currentUser ? (currentUser.admission || currentUser.adm || '') : '';

    fieldsHtml += `
      <div class="bg-slate-800/50 border border-slate-700/80 rounded-lg p-3 mb-3">
        <p class="text-xs font-bold text-amber-400 mb-2">${isLeader ? '👑 Member 1 (Team Leader)' : `👤 Member ${i} Details`}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
          <input type="text" id="t-m${i}-name" value="${nameVal}" placeholder="Full Name" required class="bg-slate-800 border border-slate-700 text-white rounded p-2.5 text-xs focus:border-amber-500 focus:outline-none">
          <input type="text" id="t-m${i}-adm" value="${admVal}" placeholder="Admission No" required class="bg-slate-800 border border-slate-700 text-white rounded p-2.5 text-xs focus:border-amber-500 focus:outline-none">
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input type="text" id="t-m${i}-branch" placeholder="Branch & Sec" required class="bg-slate-800 border border-slate-700 text-white rounded p-2.5 text-xs focus:border-amber-500 focus:outline-none">
          <input type="tel" id="t-m${i}-phone" placeholder="Phone No" required class="bg-slate-800 border border-slate-700 text-white rounded p-2.5 text-xs focus:border-amber-500 focus:outline-none">
        </div>
      </div>
    `;
  }

  if (isPaid) {
    fieldsHtml += `
      <div class="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 mb-3 text-center">
        <p class="text-xs font-bold text-amber-400 mb-1">💳 Scan & Pay Entry Fee (${currentActiveEvent.fee})</p>
        <div class="flex justify-center my-2">
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=upi://pay?pa=abesec@upi%26pn=ABESEC_Events%26am=${currentActiveEvent.fee.replace(/[^0-9]/g, '')}" alt="Payment QR" class="bg-white p-1 rounded-md border border-slate-600 max-w-[120px] h-auto">
        </div>
        <p class="text-[10px] text-slate-300 mb-2">Scan with UPI (GPay/PhonePe/Paytm)</p>
        <input type="text" id="payment-utr" placeholder="Enter 12-Digit UTR / Transaction ID" required class="w-full bg-slate-800 border border-slate-700 text-white rounded p-2.5 text-xs focus:border-amber-500 focus:outline-none text-center">
      </div>
    `;
  }

  const btnLabel = isPaid ? `Confirm Payment & Generate Pass` : 'Generate Free Digital Pass';
  fieldsHtml += `
    <button type="submit" id="btn-submit-team" class="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-lg text-xs mt-2 transition active:scale-[0.98]">
      ${btnLabel}
    </button>
  `;

  teamForm.innerHTML = fieldsHtml;

  // Re-attach Form Submit Event
  teamForm.onsubmit = function(e) {
    e.preventDefault();
    const teamName = document.getElementById('team-name').value;
    const totalMembers = currentActiveEvent.maxMembers || 4;
    const utrInput = document.getElementById('payment-utr');
    const utrVal = utrInput ? utrInput.value.trim() : 'N/A (Free)';
    
    let rosterHtml = '';
    for (let i = 1; i <= totalMembers; i++) {
      const nameEl = document.getElementById(`t-m${i}-name`);
      const admEl = document.getElementById(`t-m${i}-adm`);
      if (nameEl && nameEl.value) {
        rosterHtml += `<br>${i}. ${nameEl.value} (${admEl ? admEl.value : 'N/A'})${i === 1 ? ' - Leader' : ''}`;
      }
    }

    const m1Name = document.getElementById('t-m1-name').value;
    const m1Branch = document.getElementById('t-m1-branch').value;

    generatePass({
      passCode: `PASS-TEAM-${teamName.replace(/\s+/g, '_')}-${currentActiveEvent.clubId}`,
      title: "ABESEC DIGITAL TEAM PASS",
      detailsHtml: `
        <p class="text-amber-400 font-bold text-sm mb-1">🛡️ Team Name: ${teamName}</p>
        <p><strong>Leader Contact:</strong> ${m1Name} (${m1Branch})</p>
        <div class="my-1.5 border-t border-slate-700/60 pt-1 text-[11px] leading-relaxed">
          <strong>Team Roster (${totalMembers} Members):</strong>${rosterHtml}
        </div>
        <p><strong>Fee Paid:</strong> ${currentActiveEvent.fee}</p>
        ${currentActiveEvent.fee !== 'Free' ? `<p><strong>Transaction UTR:</strong> ${utrVal}</p>` : ''}
      `
    });
  };
}

// Proceed Registration Button Click
document.getElementById('btn-proceed-register')?.addEventListener('click', () => {
  modalEventView.classList.add('hidden');

  if (currentActiveEvent.type === 'team') {
    soloForm.classList.add('hidden');
    buildDynamicTeamForm(currentActiveEvent.maxMembers || 4);
    teamForm.classList.remove('hidden');
  } else {
    generatePass({
      passCode: `PASS-SOLO-${currentUser.admission || currentUser.adm}-${currentActiveEvent.clubId}`,
      title: "ABESEC DIGITAL EVENT PASS (SOLO)",
      detailsHtml: `
        <p><strong>Participant Name:</strong> ${currentUser.name}</p>
        <p><strong>Admission No:</strong> ${currentUser.admission || currentUser.adm}</p>
        <p><strong>Organizing Club:</strong> ${currentActiveEvent.club}</p>
        <p><strong>Fee Status:</strong> ${currentActiveEvent.fee}</p>
      `
    });
  }
});

// Print Pass Function
function printDigitalPass() {
  const passContent = document.getElementById('modal-pass-view').innerHTML;
  const printWindow = window.open('', '', 'width=750,height=850');
  
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>ABESEC Event Pass Printout</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          body { background: #0f172a; color: white; display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 15px; font-family: sans-serif; }
          .pass-btn-group { display: none !important; }
          @media print {
            body { background: white !important; color: black !important; padding: 0 !important; }
            .pass-card-container { border: 2px solid #000 !important; background: #fff !important; color: #000 !important; box-shadow: none !important; }
            .text-amber-400, .text-amber-300 { color: #000 !important; font-weight: bold; }
            .bg-slate-900, .bg-slate-800, .bg-slate-800\\/50 { background: #f8fafc !important; border: 1px solid #000 !important; color: #000 !important; }
            .text-slate-300, .text-slate-400 { color: #222 !important; }
          }
        </style>
      </head>
      <body>
        <div class="pass-card-container max-w-md w-full p-5 sm:p-6 bg-slate-900 rounded-xl border border-amber-500/30">
          ${passContent}
        </div>
        <script>
          setTimeout(() => {
            window.print();
            window.close();
          }, 600);
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

// Generate Digital Pass View Function
function generatePass(passConfig) {
  modalEventView.classList.add('hidden');
  soloForm.classList.add('hidden');
  teamForm.classList.add('hidden');
  modalPassView.classList.remove('hidden');

  modalPassView.className = "max-h-[85vh] overflow-y-auto p-1";
  modalPassView.innerHTML = `
    <div class="text-center mb-3">
      <p class="text-amber-400 font-bold text-[11px] sm:text-xs uppercase tracking-widest" id="pass-type-title">${passConfig.title}</p>
      <h2 class="text-lg sm:text-xl font-black text-white mt-1 leading-tight" id="pass-event-title">${currentActiveEvent.title}</h2>
    </div>

    <div id="pass-details-box" class="bg-slate-800/60 border border-slate-700/80 rounded-xl p-3.5 sm:p-4 text-xs text-slate-300 space-y-1.5 mb-3">
      ${passConfig.detailsHtml}
    </div>

    <div class="text-center my-3">
      <div id="qrcode" class="flex justify-center mb-2">
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=${encodeURIComponent(passConfig.passCode)}" alt="Digital Entry Pass QR" class="bg-white p-1 rounded-md border border-slate-600 mx-auto max-w-[130px] h-auto">
      </div>
      <p class="text-[10px] text-slate-400">Scan at entry gate. Valid with Official Student ID.</p>
    </div>

    <div class="pass-btn-group grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mt-4">
      <button onclick="printDigitalPass()" class="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 rounded-lg text-xs transition active:scale-[0.98] flex items-center justify-center gap-1.5">
        🖨️ Print / Save Pass
      </button>
      <button onclick="document.getElementById('modal-overlay').classList.add('hidden')" class="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 rounded-lg text-xs transition active:scale-[0.98]">
        Done / Back to Home
      </button>
    </div>
  `;
}

// Global scope expose for inline click handlers
window.printDigitalPass = printDigitalPass;

// Close Modal
document.getElementById('btn-close-modal')?.addEventListener('click', () => {
  modalOverlay.classList.add('hidden');
});


// ==========================================
// REAL-TIME STATE & REGISTRATION TRACKING
// ==========================================

let totalRegistrationCount = 0;
let registeredParticipants = [];

// Events initialized with 0 registration count
// Automatically sync all 19 events (7 Tech + 12 Cultural) from eventsData
let campusEvents = eventsData.map(e => ({
  id: e.id,
  name: e.title,
  category: e.category === 'technical' ? 'Technical' : 'Cultural',
  type: e.type === 'team' ? 'Team' : 'Solo',
  max: 200,
  count: 0
}));
// Open & Close Organizer Portal Modal
function openOrganizerModal() {
  renderOrganizerTables();
  document.getElementById('organizer-modal').classList.remove('hidden');
}

function closeOrganizerModal() {
  document.getElementById('organizer-modal').classList.add('hidden');
}

function closeModalAndReset() {
  document.getElementById('modal-overlay').classList.add('hidden');
  document.getElementById('modal-pass-view').classList.add('hidden');
}

// Render dynamic tables inside the organizer modal
  function renderOrganizerTables() {
  // Update stat boxes
  const statTotal = document.getElementById('stat-total-registrations');
  const statEvents = document.getElementById('stat-published-events');
  const statClubs = document.getElementById('stat-active-clubs'); // Active Clubs element

  if (statTotal) statTotal.innerText = totalRegistrationCount;
  if (statEvents) statEvents.innerText = eventsData.length; // 19 Events
  if (statClubs) statClubs.innerText = "15"; // Sets Active Clubs to 15
  
}
  // Render events breakdown list
  const eventsTbody = document.getElementById('organizer-events-tbody');
  if (eventsTbody) {
    eventsTbody.innerHTML = '';
    campusEvents.forEach(ev => {
      const tr = document.createElement('tr');
      const statusBadge = ev.count > 0 ? 
        `<span class="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full text-[10px] font-bold">Live (${ev.count})</span>` :
        `<span class="bg-slate-700/50 text-slate-400 px-2 py-0.5 rounded-full text-[10px] font-bold">0 Registered</span>`;

      tr.innerHTML = `
        <td class="p-3 font-medium text-white">${ev.name}</td>
        <td class="p-3">${ev.category}</td>
        <td class="p-3">${ev.type}</td>
        <td class="p-3 font-semibold text-amber-400">${ev.count} / ${ev.max}</td>
        <td class="p-3">${statusBadge}</td>
      `;
      eventsTbody.appendChild(tr);
    });
  }

  // Render registered candidates table
  const studentsTbody = document.getElementById('registered-students-tbody');
  if (studentsTbody) {
    if (registeredParticipants.length === 0) {
      studentsTbody.innerHTML = `<tr id="no-registrations-row"><td colspan="5" class="p-4 text-center text-slate-500 italic">No registrations submitted yet.</td></tr>`;
    } else {
      studentsTbody.innerHTML = '';
      registeredParticipants.forEach(reg => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td class="p-3 font-medium text-white">${reg.name}</td>
          <td class="p-3">${reg.admission}</td>
          <td class="p-3 text-slate-400">${reg.email}</td>
          <td class="p-3 text-amber-300 font-medium">${reg.eventName}</td>
          <td class="p-3"><span class="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded text-[10px]">${reg.type}</span></td>
        `;
        studentsTbody.appendChild(row);
      });
    }
  }


// Handle Solo/Team Registration Submit Action
function handleRegistrationSubmit(e, regType) {
  e.preventDefault();

  let participantName = '';
  let admissionNo = '';
  let emailId = '';

  if (regType === 'Solo') {
    participantName = document.getElementById('solo-name').value;
    admissionNo = document.getElementById('solo-admission').value;
    emailId = document.getElementById('solo-email').value;
  } else {
    participantName = document.getElementById('team-name').value + ' (Leader: ' + document.getElementById('t-m1-name').value + ')';
    admissionNo = document.getElementById('t-m1-adm').value;
    emailId = 'Team Registration';
  }

  const activeEventTitle = document.getElementById('modal-event-title')?.innerText || 'Campus Event';

  // Increment counts
  totalRegistrationCount++;

  let matchedEv = campusEvents.find(e => e.name.toLowerCase() === activeEventTitle.toLowerCase());
  if (matchedEv) {
    matchedEv.count++;
  } else if (campusEvents.length > 0) {
    campusEvents[0].count++;
  }

  // Record candidate data
  registeredParticipants.unshift({
    name: participantName,
    admission: admissionNo,
    email: emailId,
    eventName: activeEventTitle,
    type: regType
  });

  // Re-render UI
  renderOrganizerTables();

  // Show Entry Pass UI
  document.getElementById('solo-form').classList.add('hidden');
  document.getElementById('team-form').classList.add('hidden');
  document.getElementById('modal-pass-view').classList.remove('hidden');

  document.getElementById('pass-type-title').innerText = regType + " Entry Pass";
  document.getElementById('pass-event-title').innerText = activeEventTitle;
  document.getElementById('pass-details-box').innerHTML = `
    <p><strong>Registered Name:</strong> ${participantName}</p>
    <p><strong>Admission No:</strong> ${admissionNo}</p>
    <p><strong>Status:</strong> Confirmed & Recorded</p>
  `;

  // Render QR Code Pass
  const qrContainer = document.getElementById("qrcode");
  if (qrContainer) {
    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
      text: `REG-${Date.now()}-${admissionNo}`,
      width: 120,
      height: 120
    });
  }
}

// Add New Event dynamically from portal form
function handleAddNewEvent(e) {
  e.preventDefault();
  const title = document.getElementById('new-event-title').value;
  const category = document.getElementById('new-event-category').value;
  
  campusEvents.push({
    id: 'ev-' + (campusEvents.length + 1),
    name: title,
    category: category,
    type: 'Open',
    max: 200,
    count: 0
  });

  renderOrganizerTables();
  alert(`Event "${title}" has been published with 0 initial registrations!`);
  e.target.reset();
}

// Attach event handlers after DOM loads
document.addEventListener('DOMContentLoaded', () => {
  renderOrganizerTables();

  const closeBtn = document.getElementById('btn-close-modal');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      document.getElementById('modal-overlay').classList.add('hidden');
    });
  }
});
/* ==========================================================================
   COMPLETE SYSTEM: LOGOUT, TOASTS, DYNAMIC STATUS & LIVE DASHBOARD
   ========================================================================== */

// 1. LOGOUT FUNCTION
function handleLogout() {
  localStorage.removeItem('abesec_user');
  localStorage.removeItem('currentUser');
  sessionStorage.clear();

  const authSection = document.getElementById('auth-section');
  const categorySection = document.getElementById('category-section');
  const eventsSection = document.getElementById('events-section');

  if (authSection) authSection.classList.remove('hidden');
  if (categorySection) categorySection.classList.add('hidden');
  if (eventsSection) eventsSection.classList.add('hidden');

  document.getElementById('user-badge')?.classList.add('hidden');
  document.getElementById('btn-edit-profile')?.classList.add('hidden');
  document.getElementById('btn-logout')?.classList.add('hidden');

  const signinForm = document.getElementById("signin-form");
  if (signinForm) signinForm.reset();

  showToast("Successfully logged out!", "info");
}

// 2. REAL-TIME TOAST NOTIFICATION SYSTEM
function showToast(message, type = "success") {
  const container = document.getElementById("toast-notification");
  if (!container) return;

  const toast = document.createElement("div");
  const bgColors = {
    success: "bg-emerald-900/90 border-emerald-500 text-emerald-200",
    error: "bg-red-900/90 border-red-500 text-red-200",
    info: "bg-blue-900/90 border-blue-500 text-blue-200"
  };

  toast.className = `p-3 px-4 rounded-xl border backdrop-blur-md shadow-2xl text-xs font-semibold flex items-center justify-between gap-3 transition-all duration-300 transform translate-x-10 opacity-0 ${bgColors[type] || bgColors.info}`;
  toast.innerHTML = `<span>${message}</span><button onclick="this.parentElement.remove()" class="text-xs opacity-70 hover:opacity-100 font-bold">✕</button>`;

  container.appendChild(toast);
  setTimeout(() => toast.classList.remove("translate-x-10", "opacity-0"), 10);
  setTimeout(() => {
    toast.classList.add("translate-x-10", "opacity-0");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

const EVENT_STATUS_CONFIG = {
  // 🔴 CLOSED EVENTS (Tech + Cultural)
  closed: [
    // Technical Closed
    "codechef",
    "gaming zone",
    "bug hunt",

    // Cultural Closed
    "nukkad natak",
    "sargam",
    "singing"
  ],

  // 🟡 NOT YET OPEN / UPCOMING EVENTS (Tech + Cultural)
  upcoming: [
    // Technical Upcoming
    "RoboWars & Obstacle Rush",
    "AI Prompt Engineering Battle",

    // Cultural Upcoming
    "Arm Wrestling & Fitness Blitz",
    "Parliamentary Debate Competition",
    "Street Crew Dance Battle",
  ]

  // 🟢 BAAKI SAB AUTOMATIC "OPEN" DIKHENGE:
  // (e.g., Hackathon, Treasure Hunt, Dance Battle, Goonj, Drama, etc.)
};

const TECH_KEYWORDS = ["codechef", "hackathon", "prompt", "engineering", "coding", "bug", "robot", "ctf", "cyber", "tech", "web", "app", "technical", "gaming"];
const CULTURAL_KEYWORDS = ["dance", "music", "nukkad", "natak", "fashion", "cultural", "art", "drama", "singing", "sargam", "stage", "goonj"];

// 4. ACCURATE EVENT TITLE EXTRACTOR
function getActiveEventTitle(modal) {
  if (modal && modal !== document.body) {
    const titleElem = modal.querySelector('#modal-event-title, .event-title, .modal-title, [data-event-title], h1, h2, h3, h4');
    if (titleElem && titleElem.innerText.trim()) {
      return titleElem.innerText.toLowerCase().trim();
    }
  }

  if (typeof currentActiveEvent !== 'undefined' && currentActiveEvent) {
    if (currentActiveEvent.title) return currentActiveEvent.title.toLowerCase().trim();
    if (currentActiveEvent.name) return currentActiveEvent.name.toLowerCase().trim();
  }

  return "";
}

// 5. STATUS BADGE & BUTTON TOGGLER
function applyDynamicStatusBadge() {
  const proceedBtn = document.getElementById('btn-proceed-register') || 
    Array.from(document.querySelectorAll('button, a')).find(b => b.innerText && b.innerText.toUpperCase().includes('PROCEED TO REGISTRATION'));

  if (!proceedBtn) return;
  if (proceedBtn.dataset.lockActive === "true") return;

  const modal = proceedBtn.closest('div[class*="fixed"], div[class*="modal"], [role="dialog"]') || proceedBtn.parentElement;
  const eventTitleText = getActiveEventTitle(modal);

  let status = "open";

  if (eventTitleText) {
    if (EVENT_STATUS_CONFIG.closed.some(key => eventTitleText.includes(key.toLowerCase().trim()))) {
      status = "closed";
    } else if (EVENT_STATUS_CONFIG.upcoming.some(key => eventTitleText.includes(key.toLowerCase().trim()))) {
      status = "upcoming";
    }
  }

  document.querySelectorAll('#modal-reg-status-badge').forEach(b => b.remove());

  const badge = document.createElement('div');
  badge.id = 'modal-reg-status-badge';

  if (status === "open") {
    badge.className = 'w-full mb-3 p-2.5 bg-emerald-950/90 border border-emerald-500/80 text-emerald-300 text-xs font-semibold rounded-xl text-center flex items-center justify-center gap-2 shadow-lg backdrop-blur-md';
    badge.innerHTML = `<span class="relative flex h-2.5 w-2.5"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span></span>Registration Status: <span class="text-emerald-400 font-bold uppercase tracking-wider">REGISTRATION IS OPEN</span>`;
    proceedBtn.style.setProperty('display', 'block', 'important');
  } else if (status === "upcoming") {
    badge.className = 'w-full mb-3 p-2.5 bg-amber-950/90 border border-amber-500/80 text-amber-300 text-xs font-semibold rounded-xl text-center flex items-center justify-center gap-2 shadow-lg backdrop-blur-md';
    badge.innerHTML = `<span class="relative flex h-2.5 w-2.5"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span></span>Registration Status: <span class="text-amber-400 font-bold uppercase tracking-wider">REGISTRATIONS ARE NOT OPEN YET</span>`;
    proceedBtn.style.setProperty('display', 'none', 'important');
  } else {
    badge.className = 'w-full mb-3 p-2.5 bg-red-950/90 border border-red-500/80 text-red-300 text-xs font-semibold rounded-xl text-center flex items-center justify-center gap-2 shadow-lg backdrop-blur-md';
    badge.innerHTML = `<span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>Registration Status: <span class="text-red-400 font-bold uppercase tracking-wider">REGISTRATION IS CLOSED</span>`;
    proceedBtn.style.setProperty('display', 'none', 'important');
  }

  proceedBtn.parentNode.insertBefore(badge, proceedBtn);

  proceedBtn.dataset.lockActive = "true";
  setTimeout(() => { proceedBtn.dataset.lockActive = "false"; }, 200);
}

// 6. REAL-TIME DOM OBSERVER
const statusObserver = new MutationObserver(() => {
  applyDynamicStatusBadge();
});

statusObserver.observe(document.body, {
  childList: true,
  subtree: true
});

// 7. REGISTRATION DATA SAVE LOGIC
let isProcessingReg = false;
function registerUserForEvent(type = 'Solo') {
  if (isProcessingReg) return;
  isProcessingReg = true;
  setTimeout(() => { isProcessingReg = false; }, 800);

  const modal = document.querySelector('div[class*="fixed"], div[class*="modal"], [role="dialog"]') || document.body;
  const rawTitle = getActiveEventTitle(modal) || "Event";

  const isTech = TECH_KEYWORDS.some(k => rawTitle.includes(k));
  const categoryToSave = isTech ? "Technical" : "Cultural";

  let registrations = JSON.parse(localStorage.getItem('abesec_registrations') || '[]');

  registrations.push({
    id: Date.now(),
    type: type,
    eventTitle: rawTitle.toUpperCase(),
    category: categoryToSave,
    user: typeof currentUser !== 'undefined' && currentUser ? currentUser.name : 'Student',
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem('abesec_registrations', JSON.stringify(registrations));
  renderOrganizerDashboard();
  showToast("Successfully registered for event!", "success");
}

// 8. ORGANIZER DASHBOARD & SUMMARY
function renderSummaryBoxes(techCount, culturalCount) {
  let summaryContainer = document.getElementById('category-summary-banner');
  const targetParent = document.querySelector('#registered-students-tbody')?.closest('div.overflow-x-auto') || 
                       document.querySelector('table')?.parentNode;

  if (!summaryContainer && targetParent) {
    summaryContainer = document.createElement('div');
    summaryContainer.id = 'category-summary-banner';
    summaryContainer.className = 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 mt-4';
    targetParent.parentNode.insertBefore(summaryContainer, targetParent);
  }

  if (summaryContainer) {
    summaryContainer.innerHTML = `
      <div class="p-4 rounded-xl bg-slate-900/90 border border-amber-500/40 flex items-center justify-between shadow-xl">
        <div>
          <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">TECHNICAL EVENTS TOTAL</p>
          <h4 class="text-2xl font-bold text-amber-400 mt-1">${techCount} <span class="text-xs font-normal text-slate-400">Registered</span></h4>
        </div>
        <div class="h-10 w-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 text-xl">💻</div>
      </div>

      <div class="p-4 rounded-xl bg-slate-900/90 border border-purple-500/40 flex items-center justify-between shadow-xl">
        <div>
          <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">CULTURAL EVENTS TOTAL</p>
          <h4 class="text-2xl font-bold text-purple-400 mt-1">${culturalCount} <span class="text-xs font-normal text-slate-400">Registered</span></h4>
        </div>
        <div class="h-10 w-10 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 text-xl">🎭</div>
      </div>
    `;
  }
}

function renderOrganizerDashboard() {
  const registrations = JSON.parse(localStorage.getItem('abesec_registrations') || '[]');

  let techCount = 0;
  let culturalCount = 0;

  registrations.forEach(r => {
    const cat = (r.category || '').toLowerCase();
    const title = (r.eventTitle || '').toLowerCase();

    const isTech = cat === 'technical' || TECH_KEYWORDS.some(k => title.includes(k));

    if (isTech) {
      techCount++;
    } else {
      culturalCount++;
    }
  });

  const totalElem = document.getElementById('stat-total-registrations');
  if (totalElem) totalElem.innerText = registrations.length;

  renderSummaryBoxes(techCount, culturalCount);
}

// 9. GLOBAL EVENT LISTENERS
document.addEventListener('DOMContentLoaded', renderOrganizerDashboard);

document.addEventListener('click', (e) => {
  // Logout Button Hook
  if (e.target.closest('#btn-logout')) {
    handleLogout();
  }

  // Registration Button Hook
  const btn = e.target.closest('#btn-proceed-register, .btn-register-event');
  if (btn) {
    registerUserForEvent('Solo');
  }

  // Dashboard Sync Hook
  if (e.target && e.target.innerText && e.target.innerText.includes('Organizer Portal')) {
    setTimeout(renderOrganizerDashboard, 150);
  }
});
if (typeof initApp === 'function') {
  initApp();
}
