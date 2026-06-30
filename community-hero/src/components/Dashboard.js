// Dashboard Component - Renders community KPIs, dynamic Chart.js charts, and predictive analysis cards

export function createDashboard(state, actions) {
  const container = document.createElement("div");
  container.className = "dashboard-container";
  
  // Calculate dynamic stats
  const totalIssues = state.issues.length;
  const resolvedIssues = state.issues.filter(i => i.status === "resolved").length;
  const activeIssues = totalIssues - resolvedIssues;
  
  // Sum up all user points on leaderboard + active user points
  const activeHeroesCount = state.leaderboardUsers.length;
  const totalPoints = state.leaderboardUsers.reduce((sum, u) => sum + u.points, 0);

  container.innerHTML = `
    <!-- Top Stats Row -->
    <div class="dashboard-grid">
      <div class="metric-card resolved">
        <div class="metric-icon">
          <i data-lucide="check-circle-2"></i>
        </div>
        <div class="metric-info">
          <h3>Issues Resolved</h3>
          <p>${resolvedIssues}</p>
          <span>Community success rate</span>
        </div>
      </div>
      
      <div class="metric-card active">
        <div class="metric-icon">
          <i data-lucide="clock"></i>
        </div>
        <div class="metric-info">
          <h3>Active Hazards</h3>
          <p>${activeIssues}</p>
          <span>Awaiting action/review</span>
        </div>
      </div>
      
      <div class="metric-card points">
        <div class="metric-icon">
          <i data-lucide="zap"></i>
        </div>
        <div class="metric-info">
          <h3>Citizen XP Pool</h3>
          <p>${totalPoints}</p>
          <span>Total points earned</span>
        </div>
      </div>
      
      <div class="metric-card heroes">
        <div class="metric-icon">
          <i data-lucide="users"></i>
        </div>
        <div class="metric-info">
          <h3>Active Heroes</h3>
          <p>${activeHeroesCount}</p>
          <span>Registered solvers</span>
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="charts-grid">
      <!-- Resolution Trends (Line Chart) -->
      <div class="chart-card">
        <div class="chart-header">
          <h2><i data-lucide="trending-up"></i> Community Resolution Trends</h2>
          <span style="font-size:0.75rem; color:var(--text-muted);">Last 6 Months</span>
        </div>
        <div class="chart-container">
          <canvas id="trendsChart"></canvas>
        </div>
      </div>

      <!-- Category Breakdown (Doughnut Chart) -->
      <div class="chart-card">
        <div class="chart-header">
          <h2><i data-lucide="pie-chart"></i> Categories</h2>
        </div>
        <div class="chart-container">
          <canvas id="categoryChart"></canvas>
        </div>
      </div>
    </div>

    <!-- Predictive Insights Row -->
    <div class="chart-card" style="margin-bottom: 24px;">
      <div class="chart-header">
        <h2 style="color: var(--info);"><i data-lucide="cpu" style="color: var(--info);"></i> Predictive Smart Insights</h2>
        <span class="badge-ai">AI Engine Active</span>
      </div>
      
      <div class="predictive-insights-list">
        ${state.insights.map(ins => `
          <div class="insight-item">
            <div class="insight-icon">
              <i data-lucide="brain-circuit"></i>
            </div>
            <div class="insight-content">
              <h4>${ins.title}</h4>
              <p>${ins.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Attach dynamic Chart.js initialization
  container.initCharts = () => {
    const trendsCtx = document.getElementById("trendsChart")?.getContext("2d");
    const categoryCtx = document.getElementById("categoryChart")?.getContext("2d");

    if (!trendsCtx || !categoryCtx) return;

    // Calculate dynamic category counts
    const roadsCount = state.issues.filter(i => i.category === "roads").length;
    const utilsCount = state.issues.filter(i => i.category === "utilities").length;
    const envCount = state.issues.filter(i => i.category === "environment").length;
    const sanCount = state.issues.filter(i => i.category === "sanitation").length;

    // Line Chart (Resolution Trends)
    new Chart(trendsCtx, {
      type: 'line',
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: 'Issues Reported',
            data: [45, 52, 60, 48, 70, state.issues.length + 70], // dynamically anchor to issues count for realism
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139, 92, 246, 0.05)',
            borderWidth: 3,
            tension: 0.3,
            fill: true
          },
          {
            label: 'Issues Resolved',
            data: [30, 42, 55, 45, 62, state.issues.filter(i => i.status === "resolved").length + 65],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.05)',
            borderWidth: 3,
            tension: 0.3,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#9ca3af', font: { family: 'Plus Jakarta Sans' } }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#9ca3af' }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#9ca3af' }
          }
        }
      }
    });

    // Doughnut Chart (Categories)
    new Chart(categoryCtx, {
      type: 'doughnut',
      data: {
        labels: ['Roads', 'Utilities', 'Nature', 'Trash'],
        datasets: [{
          data: [roadsCount, utilsCount, envCount, sanCount],
          backgroundColor: [
            '#ef4444', // Roads - Red
            '#06b6d4', // Utilities - Cyan
            '#10b981', // Nature - Green
            '#f59e0b'  // Trash - Amber
          ],
          borderColor: '#12141c',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#9ca3af', font: { family: 'Plus Jakarta Sans' } }
          }
        }
      }
    });
  };

  return container;
}
