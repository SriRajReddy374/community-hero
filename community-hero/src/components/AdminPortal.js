// AdminPortal Component - Renders official review controls, allowing status updates (In Progress / Resolved) and verification uploads

export function createAdminPortal(state, actions) {
  const portal = document.createElement("div");
  portal.className = `admin-overlay-panel ${state.role === 'admin' ? 'active' : ''}`;

  // Filter issues that are NOT resolved, to display in selector
  const activeIssues = state.issues.filter(i => i.status !== 'resolved');
  const selectedIssue = state.issues.find(i => i.id === state.selectedAdminIssueId) || activeIssues[0];

  if (!selectedIssue) {
    portal.innerHTML = `
      <div class="admin-badge-hdr">
        <i data-lucide="shield"></i> Municipality Dashboard
      </div>
      <div style="text-align:center; padding:50px 20px; color:var(--text-muted); background:var(--bg-tertiary); border-radius:var(--radius-lg); border:1px solid var(--border-glass);">
        <i data-lucide="check-circle" style="width:48px; height:48px; margin-bottom:12px; color:var(--success);"></i>
        <p style="font-weight:700; color:#fff;">All Community Hazards Resolved!</p>
        <p style="font-size:0.8rem; margin-top:4px;">Excellent work. There are no pending citizen reports to process.</p>
      </div>
    `;
    return portal;
  }

  // Pre-set selected ID in state if not matching
  if (state.selectedAdminIssueId !== selectedIssue.id) {
    state.selectedAdminIssueId = selectedIssue.id;
  }

  const isWorking = selectedIssue.status === 'inprogress';
  
  portal.innerHTML = `
    <div class="admin-badge-hdr">
      <i data-lucide="shield"></i> Municipality Work Portal
    </div>
    
    <h2>Official Review & Dispatch</h2>
    
    <div class="form-group">
      <label for="admin-select-issue">Select Active Community Incident</label>
      <select class="admin-issue-selector" id="admin-select-issue">
        ${activeIssues.map(i => `
          <option value="${i.id}" ${i.id === selectedIssue.id ? 'selected' : ''}>
            [${i.status.toUpperCase()}] ${i.title} (${i.category})
          </option>
        `).join('')}
      </select>
    </div>

    <!-- Selected Issue Details Panel -->
    <div class="admin-details-card">
      <div class="admin-details-title-row">
        <h3 style="color:#fff; font-size:1.1rem;">${selectedIssue.title}</h3>
        <span class="issue-badge ${selectedIssue.category}">${selectedIssue.category}</span>
      </div>
      
      <p style="font-size:0.85rem; color:var(--text-secondary);">${selectedIssue.description}</p>
      
      <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-muted); border-top:1px solid var(--border-glass); padding-top:10px; margin-top:6px;">
        <span>Reporter: <b>${selectedIssue.reporter}</b></span>
        <span>Severity: <b style="color:var(--danger); text-transform:uppercase;">${selectedIssue.urgency}</b></span>
        <span>Verifications: <b style="color:var(--success);">${selectedIssue.votes} upvotes</b></span>
      </div>
    </div>

    <!-- Status Transition -->
    <div class="form-group">
      <label>Update Action Status</label>
      <div class="admin-status-flex">
        <button class="admin-status-btn inprogress ${selectedIssue.status === 'inprogress' ? 'selected' : ''}" id="status-btn-inprogress">
          <i data-lucide="loader" style="width:14px; height:14px; vertical-align:middle; margin-right:4px;"></i> Mark In Progress
        </button>
        <button class="admin-status-btn resolved" id="status-btn-resolved-trigger">
          <i data-lucide="check" style="width:14px; height:14px; vertical-align:middle; margin-right:4px;"></i> Resolve Issue...
        </button>
      </div>
    </div>

    <!-- Resolve Form Panel (Visible when user clicks Resolve) -->
    <div class="admin-details-card" id="admin-resolve-panel" style="display:none; flex-direction:column; gap:12px; border-color:var(--success-glow);">
      <h3 style="color:var(--success); font-size:0.95rem;"><i data-lucide="check-square"></i> File Resolution Report</h3>
      
      <div class="form-group">
        <label for="admin-proof-notes">Municipal Resolution Notes</label>
        <textarea id="admin-proof-notes" class="form-input" rows="2" placeholder="Detail how the issue was fixed..." style="resize:none;"></textarea>
      </div>

      <div class="form-group">
        <label>Upload Resolution Proof (Demo Presets)</label>
        <div class="admin-proof-upload" id="proof-upload-zone">
          <div id="proof-placeholder" style="color:var(--text-muted); font-size:0.8rem;">
            <i data-lucide="camera" style="width:32px; height:32px; margin-bottom:4px;"></i>
            <p>Click a preset below to attach finished proof</p>
          </div>
          <img class="admin-proof-preview" id="proof-img-preview" src="">
          
          <div style="display:flex; gap:8px; justify-content:center; margin-top:10px;">
            <button class="filter-btn proof-preset" data-preset="pothole_fixed" style="border-color:rgba(16,185,129,0.3); color:var(--success);">Fixed Pothole</button>
            <button class="filter-btn proof-preset" data-preset="leak_fixed" style="border-color:rgba(16,185,129,0.3); color:var(--success);">Repaired Pipe</button>
            <button class="filter-btn proof-preset" data-preset="trash_fixed" style="border-color:rgba(16,185,129,0.3); color:var(--success);">Cleaned Street</button>
          </div>
        </div>
      </div>

      <button class="btn-primary" id="btn-admin-submit-resolve" style="background:var(--success); box-shadow: 0 4px 12px var(--success-glow);">
        <i data-lucide="award"></i> Certify Resolution & Award XP
      </button>
    </div>
  `;

  // --- Attach Event Listeners ---

  // Dropdown issue selector change
  portal.querySelector("#admin-select-issue").addEventListener("change", (e) => {
    actions.selectAdminIssue(e.target.value);
  });

  // Mark In Progress Button
  portal.querySelector("#status-btn-inprogress").addEventListener("click", () => {
    actions.updateIssueStatus(selectedIssue.id, "inprogress");
  });

  // Trigger Resolve Panel Button
  const triggerResolveBtn = portal.querySelector("#status-btn-resolved-trigger");
  const resolvePanel = portal.querySelector("#admin-resolve-panel");
  triggerResolveBtn.addEventListener("click", () => {
    resolvePanel.style.display = resolvePanel.style.display === "none" ? "flex" : "none";
    resolvePanel.scrollIntoView({ behavior: "smooth" });
  });

  // Resolution Proof Demo Image Presets
  let selectedProofImg = "";
  portal.querySelectorAll(".proof-preset").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const preset = btn.getAttribute("data-preset");
      const preview = portal.querySelector("#proof-img-preview");
      const placeholder = portal.querySelector("#proof-placeholder");

      if (preset === "pothole_fixed") {
        selectedProofImg = "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=600";
      } else if (preset === "leak_fixed") {
        selectedProofImg = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600";
      } else if (preset === "trash_fixed") {
        selectedProofImg = "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=600";
      }

      preview.src = selectedProofImg;
      preview.style.display = "block";
      placeholder.style.display = "none";
    });
  });

  // Certify Resolution Click
  portal.querySelector("#btn-admin-submit-resolve").addEventListener("click", () => {
    const notesText = portal.querySelector("#admin-proof-notes").value.trim();
    if (!notesText) {
      alert("Please provide resolution notes for the public record.");
      return;
    }
    if (!selectedProofImg) {
      alert("Please select a proof photo to show the completed fix.");
      return;
    }

    actions.resolveIssue(selectedIssue.id, notesText, selectedProofImg);
  });

  return portal;
}
