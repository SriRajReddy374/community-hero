// Navbar Component - Renders the top header with navigation and user profile widgets

export function createNavbar(state, actions) {
  const header = document.createElement("header");
  
  const xpPercent = (state.user.xp / state.user.maxXp) * 100;
  
  header.innerHTML = `
    <div class="header-container">
      <a href="#" class="logo">
        <div class="logo-icon">
          <i data-lucide="shield-alert"></i>
        </div>
        <div class="logo-text">
          <h1>Community Hero</h1>
          <p>Hyperlocal Solver</p>
        </div>
      </a>
      
      <nav>
        <button class="nav-btn ${state.activeTab === 'dashboard' ? 'active' : ''}" data-tab="dashboard">
          <i data-lucide="layout-dashboard"></i> Dashboard
        </button>
        <button class="nav-btn ${state.activeTab === 'map' ? 'active' : ''}" data-tab="map">
          <i data-lucide="map-pin"></i> Map & Issues
        </button>
        <button class="nav-btn ${state.activeTab === 'leaderboard' ? 'active' : ''}" data-tab="leaderboard">
          <i data-lucide="trophy"></i> Leaderboard
        </button>
      </nav>
      
      <div class="user-status-widget">
        <div class="role-badge-container">
          <button class="role-btn citizen ${state.role === 'citizen' ? 'active' : ''}" data-role="citizen">Citizen</button>
          <button class="role-btn admin ${state.role === 'admin' ? 'active' : ''}" data-role="admin">Official</button>
        </div>
        
        <div class="user-profile-summary">
          <div class="xp-circle">${state.user.level}</div>
          <div class="user-stats-text">
            <span class="user-name-small">${state.user.name}</span>
            <div class="user-xp-bar-container">
              <div class="user-xp-bar-fill" style="width: ${xpPercent}%"></div>
            </div>
            <span class="user-pts-text">${state.user.points} XP • Level ${state.user.level}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach event listeners
  header.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const tab = btn.getAttribute("data-tab");
      actions.setTab(tab);
    });
  });

  header.querySelectorAll("[data-role]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const role = btn.getAttribute("data-role");
      actions.setRole(role);
    });
  });

  header.querySelector(".logo").addEventListener("click", (e) => {
    e.preventDefault();
    actions.setTab("dashboard");
  });

  return header;
}
