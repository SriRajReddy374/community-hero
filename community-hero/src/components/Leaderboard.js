// Leaderboard Component - Renders user gamified stats, unlocked badges, daily quests, and top contributor standings

export function createLeaderboard(state, actions) {
  const container = document.createElement("div");
  container.className = "gamification-grid";

  const xpPercent = (state.user.xp / state.user.maxXp) * 100;

  // Badge helper to resolve icon markup
  const getBadgeIcon = (iconName) => {
    if (iconName === "megaphone") return `<i data-lucide="megaphone"></i>`;
    if (iconName === "shield-check") return `<i data-lucide="shield-check"></i>`;
    if (iconName === "truck") return `<i data-lucide="truck"></i>`;
    return `<i data-lucide="award"></i>`;
  };

  container.innerHTML = `
    <!-- Left Column: User Profile & Badges -->
    <div class="gamification-card">
      <h2><i data-lucide="user"></i> Hero Profile</h2>
      
      <div class="hero-profile-big">
        <div class="avatar-large">
          <img src="${state.user.avatar}" alt="${state.user.name}">
          <div class="level-badge-large">${state.user.level}</div>
        </div>
        
        <div class="hero-info-big">
          <h3>${state.user.name}</h3>
          <p>Community Guardian</p>
          
          <div class="xp-progress-large">
            <div class="xp-label-row">
              <span>Progress to Level ${state.user.level + 1}</span>
              <span>${state.user.xp} / ${state.user.maxXp} XP</span>
            </div>
            <div class="xp-bar-outer">
              <div class="xp-bar-inner" style="width: ${xpPercent}%"></div>
            </div>
          </div>
        </div>

        <!-- Mini Stats Grid -->
        <div class="stats-grid-mini">
          <div class="stat-box-mini">
            <span>Points</span>
            <p>${state.user.points}</p>
          </div>
          <div class="stat-box-mini">
            <span>Verified</span>
            <p>${state.issues.filter(i => i.userVoted === 'verified').length}</p>
          </div>
          <div class="stat-box-mini">
            <span>Badges</span>
            <p>${state.user.badges.filter(b => b.unlocked).length}</p>
          </div>
        </div>

        <!-- Badges Grid -->
        <div class="badges-container">
          <h4>Achievements & Badges</h4>
          <div class="badges-grid">
            ${state.user.badges.map(b => `
              <div class="badge-item ${b.unlocked ? 'unlocked' : ''}" title="${b.desc}">
                <div class="badge-icon-wrap">
                  ${getBadgeIcon(b.icon)}
                </div>
                <p>${b.title}</p>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    </div>

    <!-- Right Column: Quests & Global Leaderboard -->
    <div style="display: flex; flex-direction: column; gap: 24px;">
      
      <!-- Daily Quests Card -->
      <div class="gamification-card">
        <h2 style="color: var(--warning);"><i data-lucide="target" style="color: var(--warning);"></i> Daily Quests</h2>
        <div class="quests-list">
          ${state.quests.map(quest => {
            const qPercent = (quest.progress / quest.target) * 100;
            return `
              <div class="quest-item ${quest.completed ? 'completed' : ''}">
                <div class="quest-details">
                  <div class="quest-title-row">
                    <span class="quest-title">${quest.title}</span>
                    <span class="quest-reward">+${quest.reward} XP</span>
                  </div>
                  <p class="quest-desc">${quest.desc}</p>
                  
                  <div class="quest-progress-container">
                    <div class="quest-progress-bar">
                      <div class="quest-progress-fill" style="width: ${qPercent}%"></div>
                    </div>
                    <span class="quest-status-text">${quest.progress}/${quest.target}</span>
                  </div>
                </div>
                <div class="quest-checkbox">
                  <i data-lucide="check" style="width: 14px; height: 14px;"></i>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Leaderboard Card -->
      <div class="gamification-card">
        <h2><i data-lucide="medal" style="color: var(--gold);"></i> Global Leaderboard</h2>
        <div class="leaderboard-list">
          ${state.leaderboardUsers.map((user, index) => {
            const rank = index + 1;
            const rankClass = rank <= 3 ? `rank-${rank}` : '';
            return `
              <div class="leaderboard-item ${rankClass}">
                <div class="rank-number">#${rank}</div>
                <img class="leaderboard-avatar" src="${user.avatar}" alt="${user.name}">
                <div class="leaderboard-name">${user.name}</div>
                <div class="leaderboard-level">Lvl ${user.level}</div>
                <div class="leaderboard-xp">${user.points} pts</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

    </div>
  `;

  return container;
}
