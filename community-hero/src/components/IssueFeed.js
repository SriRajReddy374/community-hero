// IssueFeed Component - Renders filters, list of issues, verification mechanisms, and commenting widgets

export function createIssueFeed(state, actions) {
  const feedContainer = document.createElement("div");
  feedContainer.className = "feed-panel";

  // Filter UI HTML
  feedContainer.innerHTML = `
    <div class="feed-header">
      <h2><i data-lucide="list-todo"></i> Community Reports</h2>
      <div class="feed-actions">
        ${state.role === 'citizen' ? `
          <button class="btn-primary" id="btn-show-report">
            <i data-lucide="plus-circle"></i> File Report
          </button>
        ` : `
          <div style="font-size:0.8rem; color:var(--info); font-weight:700; border:1px solid rgba(6,182,212,0.2); padding: 6px 12px; border-radius: var(--radius-sm); background: var(--info-glow);">
            <i data-lucide="shield-check" style="width: 14px; height: 14px; vertical-align:middle; margin-right: 4px;"></i> Official Review Active
          </div>
        `}
      </div>
    </div>

    <!-- Filters Row -->
    <div class="feed-filters">
      <div style="font-size: 0.7rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Filter Categories</div>
      <div class="filter-row" id="category-filters">
        <button class="filter-btn cat-f ${state.activeFilters.category === 'all' ? 'active' : ''}" data-val="all">All</button>
        <button class="filter-btn cat-f ${state.activeFilters.category === 'roads' ? 'active' : ''}" data-val="roads">Roads</button>
        <button class="filter-btn cat-f ${state.activeFilters.category === 'utilities' ? 'active' : ''}" data-val="utilities">Utilities</button>
        <button class="filter-btn cat-f ${state.activeFilters.category === 'environment' ? 'active' : ''}" data-val="environment">Nature</button>
        <button class="filter-btn cat-f ${state.activeFilters.category === 'sanitation' ? 'active' : ''}" data-val="sanitation">Trash</button>
      </div>
      
      <div style="font-size: 0.7rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-top: 4px;">Filter Status</div>
      <div class="filter-row" id="status-filters">
        <button class="filter-btn stat-f ${state.activeFilters.status === 'all' ? 'active' : ''}" data-val="all">All Status</button>
        <button class="filter-btn stat-f ${state.activeFilters.status === 'reported' ? 'active' : ''}" data-val="reported">Reported</button>
        <button class="filter-btn stat-f ${state.activeFilters.status === 'verified' ? 'active' : ''}" data-val="verified">Verified</button>
        <button class="filter-btn stat-f ${state.activeFilters.status === 'inprogress' ? 'active' : ''}" data-val="inprogress">In Progress</button>
        <button class="filter-btn stat-f ${state.activeFilters.status === 'resolved' ? 'active' : ''}" data-val="resolved">Resolved</button>
      </div>
    </div>

    <!-- Scrollable Feed -->
    <div class="issue-feed-scroll" id="issues-list"></div>
  `;

  // Attach filters logic
  feedContainer.querySelectorAll(".cat-f").forEach(btn => {
    btn.addEventListener("click", () => {
      actions.setFilter("category", btn.getAttribute("data-val"));
    });
  });

  feedContainer.querySelectorAll(".stat-f").forEach(btn => {
    btn.addEventListener("click", () => {
      actions.setFilter("status", btn.getAttribute("data-val"));
    });
  });

  // Attach Show Report Form trigger
  const showReportBtn = feedContainer.querySelector("#btn-show-report");
  if (showReportBtn) {
    showReportBtn.addEventListener("click", () => {
      actions.toggleReporting(true);
    });
  }

  // Render list of issues inside the feed list container
  const issuesList = feedContainer.querySelector("#issues-list");
  
  // Apply filtering
  const filteredIssues = state.issues.filter(issue => {
    const cat = state.activeFilters.category;
    const stat = state.activeFilters.status;
    return (cat === "all" || issue.category === cat) && (stat === "all" || issue.status === stat);
  });

  if (filteredIssues.length === 0) {
    issuesList.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; color: var(--text-muted); background: var(--bg-secondary); border: 1px solid var(--border-glass); border-radius: var(--radius-lg);">
        <i data-lucide="folder-open" style="width: 48px; height: 48px; margin-bottom: 12px; opacity: 0.5;"></i>
        <p style="font-weight: 600;">No community reports match selected filters.</p>
        <p style="font-size: 0.8rem; margin-top: 4px;">Try selecting other categories or file a new report!</p>
      </div>
    `;
    return feedContainer;
  }

  // Render each issue as a DOM card element
  filteredIssues.forEach(issue => {
    const card = document.createElement("div");
    card.className = "issue-card";
    card.id = `issue-card-${issue.id}`;

    const isVerified = issue.userVoted === "verified";
    const isDisputed = issue.userVoted === "disputed";
    
    let commentsOpen = state.openCommentsIssueId === issue.id;

    card.innerHTML = `
      <div class="issue-card-top">
        <div class="issue-meta">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="issue-badge ${issue.category}">${issue.category}</span>
            <span class="issue-badge" style="background: rgba(255,255,255,0.05); color: var(--text-secondary);">
              Urgency: ${issue.urgency}
            </span>
          </div>
          <h3 class="issue-title" style="margin-top: 6px;">${issue.title}</h3>
          <div class="issue-details-row">
            <span>By <b>${issue.reporter}</b></span> • <span>${issue.reportedAt}</span>
          </div>
        </div>
        
        <div class="issue-status ${issue.status}">
          <span class="status-dot"></span>
          ${issue.status}
        </div>
      </div>

      <p class="issue-description">${issue.description}</p>

      ${issue.image ? `
        <div class="issue-image-container">
          <img src="${issue.image}" class="issue-img">
        </div>
      ` : ''}

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div class="issue-location-tag">
          <i data-lucide="map-pin" style="width: 12px; height: 12px;"></i>
          <span>${issue.lat.toFixed(4)}, ${issue.lng.toFixed(4)}</span>
        </div>
        
        <button class="comment-toggle-btn" data-id="${issue.id}">
          <i data-lucide="message-square" style="width: 14px; height: 14px;"></i>
          ${issue.comments.length} Comments
        </button>
      </div>

      <!-- Resolution Proof Banner -->
      ${issue.status === 'resolved' && issue.resolutionProof ? `
        <div class="resolution-proof">
          <img src="${issue.resolutionProof.proofImage}" class="proof-img-mini">
          <div class="proof-details">
            <h5>Official Resolution Proof</h5>
            <p>${issue.resolutionProof.notes}</p>
            <span style="font-size:0.65rem; color:var(--text-muted);">${issue.resolutionProof.resolvedAt}</span>
          </div>
        </div>
      ` : ''}

      <!-- Voting & Verification controls -->
      <div class="issue-card-actions">
        <div class="verification-actions">
          <button class="action-pill verify-btn ${isVerified ? 'verify-active' : ''}" data-id="${issue.id}">
            <i data-lucide="thumbs-up" style="width: 14px; height: 14px;"></i>
            Verify (${issue.votes})
          </button>
          <button class="action-pill dispute-btn ${isDisputed ? 'dispute-active' : ''}" data-id="${issue.id}">
            <i data-lucide="alert-triangle" style="width: 14px; height: 14px;"></i>
            Dispute (${issue.disputes})
          </button>
        </div>
        
        <span style="font-size:0.7rem; color:var(--text-muted); font-weight:700;">
          ${issue.votes >= 5 ? '<span style="color:var(--success);"><i data-lucide="check-circle-2" style="width:12px; height:12px; vertical-align:middle;"></i> Auto-Verified</span>' : 'Awaiting community verification'}
        </span>
      </div>

      <!-- Comments Dropdown -->
      <div class="comments-section ${commentsOpen ? 'active' : ''}" id="comments-section-${issue.id}">
        <div class="comment-list">
          ${issue.comments.length === 0 ? `
            <div style="font-size:0.75rem; color:var(--text-muted); padding:4px;">No comments yet. Be the first to start the discussion!</div>
          ` : issue.comments.map(c => `
            <div class="comment-item">
              <div class="comment-author">
                <span>${c.author}</span>
                <span class="comment-time">${c.time}</span>
              </div>
              <p>${c.text}</p>
            </div>
          `).join('')}
        </div>
        
        <div class="comment-input-row">
          <input type="text" class="comment-input" id="comment-input-${issue.id}" placeholder="Type local insight or details...">
          <button class="comment-submit-btn" data-id="${issue.id}">
            <i data-lucide="send" style="width: 14px; height: 14px;"></i>
          </button>
        </div>
      </div>
    `;

    // Attach local Card listeners
    
    // Comments toggling
    card.querySelector(".comment-toggle-btn").addEventListener("click", () => {
      actions.toggleComments(issue.id);
    });

    // Submitting comments
    card.querySelector(".comment-submit-btn").addEventListener("click", () => {
      const input = card.querySelector(`#comment-input-${issue.id}`);
      const text = input.value.trim();
      if (text) {
        actions.addComment(issue.id, text);
        input.value = "";
      }
    });

    // Hit enter in comment input submits comment
    card.querySelector(`#comment-input-${issue.id}`).addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const text = e.target.value.trim();
        if (text) {
          actions.addComment(issue.id, text);
          e.target.value = "";
        }
      }
    });

    // Verify Click
    card.querySelector(".verify-btn").addEventListener("click", () => {
      actions.voteIssue(issue.id, "verified");
    });

    // Dispute Click
    card.querySelector(".dispute-btn").addEventListener("click", () => {
      actions.voteIssue(issue.id, "disputed");
    });

    issuesList.appendChild(card);
  });

  return feedContainer;
}
