// ========== STORAGE KEYS ==========
const STORAGE_KEYS = {
  REGISTRATIONS: 'festhub_registrations',
  TEAM_REQUESTS: 'festhub_team_requests',
  ANNOUNCEMENTS: 'festhub_announcements',
  USERNAME: 'festhub_username'
};

// ========== USER NAME MANAGEMENT (ADD THIS SECTION AT THE TOP) ==========
let currentUserName = localStorage.getItem(STORAGE_KEYS.USERNAME) || 'Guest';

function showNamePrompt() {
  let name = prompt("👋 Welcome to Chitkara Fest 2026!\n\nPlease enter your name to continue:", currentUserName === 'Guest' ? '' : currentUserName);
  if (name && name.trim()) {
    currentUserName = name.trim();
    localStorage.setItem(STORAGE_KEYS.USERNAME, currentUserName);
    document.getElementById('displayUserName').innerHTML = `👤 ${currentUserName}`;
    updateAllNameDisplays();
    renderMyRegistrations(); // Refresh registrations with new name
  }
}

function updateAllNameDisplays() {
  document.querySelectorAll('.user-name-tag').forEach(el => {
    el.innerHTML = currentUserName;
  });
}

// ========== EVENTS DATA - UPDATED FOR 2026 CHITKARA FEST ==========
const eventsData = [
  { id: 1, name: "🎸 Battle of Bands", date: "5 June 2026, 3:00 PM", venue: "Exploratorium", maxSeats: 40, registeredCount: 0, isOpen: true },
  { id: 2, name: "💃 Solo Dance Fever", date: "5 June 2026, 10:00 AM", venue: "Exploratorium", maxSeats: 30, registeredCount: 0, isOpen: true },
  { id: 3, name: "🤖 Code Debugger", date: "5 June 2026, 1:00 PM", venue: "Picasso Block Basement", maxSeats: 25, registeredCount: 0, isOpen: true },
  { id: 4, name: "🎭 Street Play", date: "5 June 2026, 6:00 PM", venue: "Alpha Ground", maxSeats: 20, registeredCount: 0, isOpen: true },
  { id: 5, name: "📸 Reel Making Contest", date: "6 June 2026, 10:00 AM", venue: "Carnegie Hall", maxSeats: 35, registeredCount: 0, isOpen: true },
  { id: 6, name: "🏏 Cricket Premier League", date: "6 June 2026, 7:00 AM", venue: "Omega Zone", maxSeats: 12, registeredCount: 0, isOpen: true },
  { id: 7, name: "🎤 Stand-up Comedy", date: "6 June 2026, 4:00 PM", venue: "Exploratorium", maxSeats: 50, registeredCount: 0, isOpen: true }
];

// ========== GLOBAL STATE ==========
let userRegistrations = []; // Now stores objects with userName
let teamRequirements = [];
let announcements = [];

// ========== INITIALIZE DATA FROM LOCALSTORAGE ==========
function loadData() {
  // Load registrations (new format with userName)
  const storedReg = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
  if (storedReg) {
    userRegistrations = JSON.parse(storedReg);
  } else {
    userRegistrations = [];
  }
  
  // Load team requirements
  const storedTeam = localStorage.getItem(STORAGE_KEYS.TEAM_REQUESTS);
  if (storedTeam) {
    teamRequirements = JSON.parse(storedTeam);
  } else {
    teamRequirements = [
      { id: 101, skill: "🎸 Lead Guitarist Needed", description: "Looking for experienced guitarist for Battle of Bands at Exploratorium on 5 June", contact: "contact@chitkara.edu.in" },
      { id: 102, skill: "💻 React Developer", description: "Need frontend dev for Code Debugger event at Picasso Block on 5 June 1 PM", contact: "@codemaster_chitkara" },
      { id: 103, skill: "🎭 Drama Artists", description: "Looking for street play performers for Alpha Ground on 5 June 6 PM", contact: "drama@chitkara.in" }
    ];
    saveTeamRequirements();
  }
  
  // Load announcements
  const storedAnn = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
  if (storedAnn) {
    announcements = JSON.parse(storedAnn);
  } else {
    announcements = [
      { id: 1, text: "🎉 Chitkara Fest 2026 starts June 5th! Register now for early bird discounts!", timestamp: new Date().toLocaleString() },
      { id: 2, text: "🏆 Winner gets Trophy + ₹20k cash prize for Battle of Bands!", timestamp: new Date().toLocaleString() },
      { id: 3, text: "⚠️ Code Debugger event at Picasso Block Basement at 1 PM on 5th June", timestamp: new Date().toLocaleString() },
      { id: 4, text: "🎤 Stand-up Comedy on 6th June 4 PM at Exploratorium - Special guest comedian!", timestamp: new Date().toLocaleString() }
    ];
    saveAnnouncements();
  }
  
  syncEventCounts();
}

function saveRegistrations() {
  localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(userRegistrations));
}

function saveTeamRequirements() {
  localStorage.setItem(STORAGE_KEYS.TEAM_REQUESTS, JSON.stringify(teamRequirements));
}

function saveAnnouncements() {
  localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
}

// Sync event registered counts (updated for new format)
function syncEventCounts() {
  eventsData.forEach(ev => ev.registeredCount = 0);
  userRegistrations.forEach(reg => {
    const ev = eventsData.find(e => e.id === reg.eventId);
    if (ev) ev.registeredCount++;
  });
  eventsData.forEach(ev => {
    ev.isOpen = ev.registeredCount < ev.maxSeats;
  });
}

// ========== REGISTRATION FUNCTIONS (UPDATED WITH USERNAME) ==========
function registerForEvent(eventId) {
  const event = eventsData.find(e => e.id === eventId);
  if (!event) return false;
  
  // Check if already registered by this user
  if (userRegistrations.some(reg => reg.eventId === eventId && reg.userName === currentUserName)) {
    alert(`⚠️ ${currentUserName}, you are already registered for ${event.name}!`);
    return false;
  }
  
  if (!event.isOpen) {
    alert(`❌ ${event.name} is full! No seats available. Maximum capacity: ${event.maxSeats}`);
    return false;
  }
  
  // Store registration with username
  userRegistrations.push({
    eventId: eventId,
    userName: currentUserName,
    eventName: event.name,
    date: event.date,
    venue: event.venue,
    timestamp: new Date().toLocaleString()
  });
  
  saveRegistrations();
  syncEventCounts();
  renderEvents();
  renderMyRegistrations();
  alert(`✅ ${currentUserName}, you successfully registered for ${event.name}!\n📍 Venue: ${event.venue}\n📅 Date: ${event.date}`);
  return true;
}

function cancelRegistration(eventId) {
  const event = eventsData.find(e => e.id === eventId);
  const index = userRegistrations.findIndex(reg => reg.eventId === eventId && reg.userName === currentUserName);
  if (index !== -1) {
    userRegistrations.splice(index, 1);
    saveRegistrations();
    syncEventCounts();
    renderEvents();
    renderMyRegistrations();
    alert(`❌ ${currentUserName}, cancelled registration for ${event?.name || 'event'}`);
  }
}

// ========== TEAM FUNCTIONS ==========
function addTeamRequirement(skill, description, contact) {
  if (!skill.trim() && !description.trim()) {
    alert("Please enter skill or description");
    return false;
  }
  const newReq = {
    id: Date.now(),
    skill: skill.trim() || "General Requirement",
    description: description.trim() || "Looking for teammates for Chitkara Fest 2026",
    contact: contact.trim() || "Contact via fest portal",
    postedBy: currentUserName,
    timestamp: new Date().toLocaleString()
  };
  teamRequirements.unshift(newReq);
  saveTeamRequirements();
  renderTeamMatcher();
  alert("✅ Requirement posted successfully! Students from Chitkara can now see your post.");
  return true;
}

function deleteTeamRequirement(id) {
  teamRequirements = teamRequirements.filter(req => req.id !== id);
  saveTeamRequirements();
  renderTeamMatcher();
}

// ========== ANNOUNCEMENT FUNCTIONS ==========
function addAnnouncement(text) {
  if (!text.trim()) {
    alert("Please enter announcement text");
    return;
  }
  const newAnn = {
    id: Date.now(),
    text: text.trim(),
    timestamp: new Date().toLocaleString(),
    postedBy: "Admin"
  };
  announcements.unshift(newAnn);
  saveAnnouncements();
  renderAnnouncements();
  document.getElementById('newAnnounceText').value = '';
  alert("📢 Announcement posted to Chitkara Fest notice board!");
}

// ========== BUDGET CALCULATION ==========
function updateBudget() {
  const income = parseFloat(document.getElementById('incomeInput')?.value) || 0;
  const venue = parseFloat(document.getElementById('venueCost')?.value) || 0;
  const artist = parseFloat(document.getElementById('artistCost')?.value) || 0;
  const marketing = parseFloat(document.getElementById('marketingCost')?.value) || 0;
  const misc = parseFloat(document.getElementById('miscCost')?.value) || 0;
  
  const totalExpense = venue + artist + marketing + misc;
  const netBalance = income - totalExpense;
  
  document.getElementById('totalIncome').innerHTML = `₹${income.toLocaleString()}`;
  document.getElementById('totalExpenses').innerHTML = `₹${totalExpense.toLocaleString()}`;
  const netSpan = document.getElementById('netBalance');
  netSpan.innerHTML = `₹${netBalance.toLocaleString()}`;
  
  if (netBalance >= 0) {
    netSpan.style.color = '#4ade80';
  } else {
    netSpan.style.color = '#f87171';
  }
  
  const adviceDiv = document.getElementById('budgetAdvice');
  if (netBalance >= 15000) {
    adviceDiv.innerHTML = "🎉 Excellent! Strong surplus. Upgrade prizes or add more attractions for Chitkara Fest!";
    adviceDiv.className = "budget-advice profit";
  } else if (netBalance >= 0) {
    adviceDiv.innerHTML = "✅ Balanced budget! Consider adding more sponsors for better profits.";
    adviceDiv.className = "budget-advice profit";
  } else {
    adviceDiv.innerHTML = "⚠️ Over budget! Seek more sponsors or reduce expenses for the fest.";
    adviceDiv.className = "budget-advice loss";
  }
}

// ========== RENDER FUNCTIONS (UPDATED TO SHOW USER NAMES) ==========
function renderEvents() {
  const container = document.getElementById('eventsContainer');
  if (!container) return;
  
  container.innerHTML = eventsData.map(event => {
    const isRegistered = userRegistrations.some(reg => reg.eventId === event.id && reg.userName === currentUserName);
    const seatsLeft = event.maxSeats - event.registeredCount;
    
    // Get list of registered users for this event
    const registeredUsersList = userRegistrations
      .filter(reg => reg.eventId === event.id)
      .map(reg => reg.userName)
      .join(', ');
    
    return `
      <div class="event-card">
        <div class="event-title">${event.name}</div>
        <div class="event-detail">📅 ${event.date}</div>
        <div class="event-detail">📍 ${event.venue}</div>
        <div class="event-badge">🎟️ ${seatsLeft} / ${event.maxSeats} seats left</div>
        ${registeredUsersList ? `<div class="registered-users"><strong>👥 Registered (${userRegistrations.filter(reg => reg.eventId === event.id).length}):</strong> ${registeredUsersList}</div>` : '<div class="registered-users">👥 No registrations yet. Be the first!</div>'}
        <button class="register-btn" data-id="${event.id}" ${!event.isOpen || isRegistered ? 'disabled' : ''}>
          ${isRegistered ? '✅ Registered' : (event.isOpen ? 'Register Now' : 'Sold Out')}
        </button>
        ${isRegistered ? `<button class="cancel-btn" data-cancel="${event.id}">❌ Cancel Registration</button>` : ''}
      </div>
    `;
  }).join('');
  
  // Attach event listeners
  document.querySelectorAll('.register-btn[data-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(btn.dataset.id);
      registerForEvent(id);
    });
  });
  
  document.querySelectorAll('.cancel-btn[data-cancel]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(btn.dataset.cancel);
      cancelRegistration(id);
    });
  });
}

function renderMyRegistrations() {
  const container = document.getElementById('myRegistrationsList');
  if (!container) return;
  
  const myRegisteredEvents = userRegistrations.filter(reg => reg.userName === currentUserName);
  
  if (myRegisteredEvents.length === 0) {
    container.innerHTML = `<div class="empty-state">✨ ${currentUserName}, you haven't registered for any events yet. Go to Events tab and register now! ✨</div>`;
    return;
  }
  
  container.innerHTML = myRegisteredEvents.map(reg => `
    <div class="reg-card">
      <div class="event-title">${reg.eventName}</div>
      <div class="event-detail">📅 ${reg.date}</div>
      <div class="event-detail">📍 ${reg.venue}</div>
      <div class="event-detail">✅ Registered by: <strong>${reg.userName}</strong></div>
      <div class="event-badge">Registered on: ${reg.timestamp}</div>
      <button class="cancel-btn" data-cancel-reg="${reg.eventId}">Cancel Registration</button>
    </div>
  `).join('');
  
  document.querySelectorAll('[data-cancel-reg]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(btn.dataset.cancelReg);
      cancelRegistration(id);
    });
  });
}

function renderTeamMatcher() {
  const container = document.getElementById('teamRequirementsList');
  if (!container) return;
  
  if (teamRequirements.length === 0) {
    container.innerHTML = `<div class="empty-state">🤝 No open requirements. Be the first to post for Chitkara Fest!</div>`;
    return;
  }
  
  container.innerHTML = teamRequirements.map(req => `
    <div class="team-card">
      <div class="team-info">
        <h4>${req.skill}</h4>
        <p>${req.description}</p>
        <small>📞 ${req.contact}</small>
        <small style="display:block; margin-top:5px; color:#ffb347;">👤 Posted by: ${req.postedBy || 'Anonymous'}</small>
      </div>
      <button class="delete-team-btn" data-del="${req.id}">✖ Remove</button>
    </div>
  `).join('');
  
  document.querySelectorAll('.delete-team-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(btn.dataset.del);
      deleteTeamRequirement(id);
    });
  });
}

function renderAnnouncements() {
  const container = document.getElementById('announcementsList');
  if (!container) return;
  
  if (announcements.length === 0) {
    container.innerHTML = `<div class="empty-state">📢 No announcements yet.</div>`;
    return;
  }
  
  container.innerHTML = announcements.map(ann => `
    <div class="announcement-item">
      <div class="announcement-text">📢 ${ann.text}</div>
      <div class="announcement-time">🕒 ${ann.timestamp} | Posted by: ${ann.postedBy || 'Admin'}</div>
    </div>
  `).join('');
}

// ========== TAB SWITCHING ==========
function switchTab(tabId) {
  document.querySelectorAll('.tab-pane').forEach(pane => {
    pane.classList.remove('active-pane');
  });
  document.getElementById(tabId).classList.add('active-pane');
  
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.tab === tabId) {
      btn.classList.add('active');
    }
  });
  
  // Re-render dynamic content
  renderMyRegistrations();
  renderTeamMatcher();
  renderAnnouncements();
  updateBudget();
}

// ========== SHARE FUNCTIONALITY ==========
function shareFest() {
  const shareUrl = `${window.location.origin}${window.location.pathname}?name=${encodeURIComponent(currentUserName)}`;
  navigator.clipboard.writeText(shareUrl);
  alert(`🔗 Link copied!\n\nShare this link: ${shareUrl}\n\nWhen your friends open it, they will see your name on their website!\n\nThey can change their name by clicking the "Change" button.`);
}

// ========== EVENT LISTENERS ==========
function setupEventListeners() {
  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
    });
  });
  
  // Post requirement
  document.getElementById('postRequirementBtn')?.addEventListener('click', () => {
    const skill = document.getElementById('teamSkill').value;
    const desc = document.getElementById('teamDesc').value;
    const contact = document.getElementById('teamContact').value;
    addTeamRequirement(skill, desc, contact);
    document.getElementById('teamSkill').value = '';
    document.getElementById('teamDesc').value = '';
    document.getElementById('teamContact').value = '';
  });
  
  // Calculate budget
  document.getElementById('calcBudgetBtn')?.addEventListener('click', updateBudget);
  
  // Add announcement
  document.getElementById('addAnnounceBtn')?.addEventListener('click', () => {
    const text = document.getElementById('newAnnounceText').value;
    addAnnouncement(text);
  });
  
  // Change name button
  document.getElementById('changeNameBtn')?.addEventListener('click', showNamePrompt);
  
  // Share button
  document.getElementById('shareBtn')?.addEventListener('click', shareFest);
  
  // Real-time budget update
  const budgetInputs = ['incomeInput', 'venueCost', 'artistCost', 'marketingCost', 'miscCost'];
  budgetInputs.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', updateBudget);
  });
}

// ========== INITIALIZE APP (UPDATED WITH NAME INITIALIZATION) ==========
function init() {
  loadData();
  
  // Initialize user name
  if (!currentUserName || currentUserName === 'Guest') {
    let name = prompt("🎪 Welcome to Chitkara Fest 2026!\n\nPlease enter your name to continue:", "");
    if (name && name.trim()) {
      currentUserName = name.trim();
      localStorage.setItem(STORAGE_KEYS.USERNAME, currentUserName);
    } else {
      currentUserName = "Fest Lover";
    }
  }
  document.getElementById('displayUserName').innerHTML = `👤 ${currentUserName}`;
  
  // Check URL for shared name
  const urlParams = new URLSearchParams(window.location.search);
  const sharedName = urlParams.get('name');
  if (sharedName && sharedName !== currentUserName) {
    currentUserName = sharedName;
    localStorage.setItem(STORAGE_KEYS.USERNAME, currentUserName);
    document.getElementById('displayUserName').innerHTML = `👤 ${currentUserName}`;
    alert(`👋 Hey ${currentUserName}! Welcome to the fest portal.`);
  }
  
  renderEvents();
  renderMyRegistrations();
  renderTeamMatcher();
  renderAnnouncements();
  updateBudget();
  setupEventListeners();
}

// Start the app
init();