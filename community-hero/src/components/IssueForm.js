// IssueForm Component - Renders the issue submission form, incorporating drag-and-drop & demo buttons for the simulated AI image analyzer

export function createIssueForm(state, actions) {
  const form = document.createElement("div");
  form.className = `report-form-container ${state.isReporting ? 'active' : ''}`;

  const coordsText = state.newIssueLocation 
    ? `${state.newIssueLocation.lat.toFixed(5)}, ${state.newIssueLocation.lng.toFixed(5)}`
    : "No location selected (Click map to select)";

  const hasLocation = !!state.newIssueLocation;

  form.innerHTML = `
    <div class="map-header">
      <h2><i data-lucide="file-plus-2"></i> Report New Issue</h2>
      <button class="btn-secondary" id="form-cancel" style="padding: 6px 12px; font-size: 0.8rem;">
        <i data-lucide="x"></i> Close
      </button>
    </div>

    <!-- Image Upload Area -->
    <div class="form-group">
      <label>Issue Image (Drag & drop or try a demo image)</label>
      <div class="upload-dropzone" id="image-dropzone">
        
        <div class="upload-placeholder" id="upload-placeholder" style="${state.selectedImage ? 'display:none;' : 'display:flex;'}">
          <i data-lucide="image" style="width: 48px; height: 48px; color: var(--text-muted);"></i>
          <p>Drag and drop image here, or click to upload</p>
          <span style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 8px;">Select a preset demo below for instant AI categorization testing:</span>
          
          <div style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; z-index: 10;">
            <button class="filter-btn demo-img-btn" data-demo="pothole" style="background: rgba(239, 68, 68, 0.1); color: var(--danger); border-color: rgba(239, 68, 68, 0.2);">
              Demo: Pothole
            </button>
            <button class="filter-btn demo-img-btn" data-demo="leak" style="background: rgba(6, 182, 212, 0.1); color: var(--info); border-color: rgba(6, 182, 212, 0.2);">
              Demo: Water Leak
            </button>
            <button class="filter-btn demo-img-btn" data-demo="garbage" style="background: rgba(245, 158, 11, 0.1); color: var(--warning); border-color: rgba(245, 158, 11, 0.2);">
              Demo: Garbage Bin
            </button>
          </div>
        </div>

        <div class="upload-preview-container" id="upload-preview-container" style="${state.selectedImage ? 'display:flex;' : 'display:none;'}">
          <img src="${state.selectedImage || ''}" class="upload-preview-img" id="preview-img">
          <button class="filter-btn" id="clear-image" style="margin-top: 4px; padding: 4px 10px; font-size: 0.7rem;">
            Change Image
          </button>
        </div>

        <!-- AI Scanning Progress Overlay -->
        <div class="ai-scanner-overlay" id="ai-scanner" style="${state.aiScanning ? 'display:flex;' : 'display:none;'}">
          <div class="ai-scan-bar"></div>
          <div class="ai-scan-status">
            <i data-lucide="cpu" class="pulse-info"></i>
            <span id="ai-status-text">AI Scanning: ${state.aiScanProgress}%</span>
          </div>
          <p style="font-size: 0.75rem; color: var(--text-secondary);">Analyzing imagery for classification & hazard level...</p>
        </div>

      </div>
    </div>

    <!-- Details fields -->
    <div class="form-group">
      <label for="issue-title-input">Issue Title</label>
      <input type="text" id="issue-title-input" class="form-input" placeholder="e.g., Damaged Pothole" value="${state.scannedTitle || ''}">
    </div>

    <div class="form-group">
      <label for="issue-desc-input">Description</label>
      <textarea id="issue-desc-input" class="form-input" rows="3" placeholder="Describe the details and size of the issue..." style="resize: none;">${state.scannedDescription || ''}</textarea>
    </div>

    <!-- Coordinates display -->
    <div class="form-group">
      <label>Location Coordinates</label>
      <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-tertiary); border: 1px solid var(--border-glass); border-radius: var(--radius-md); padding: 10px 12px;">
        <span style="font-size: 0.85rem; color: ${hasLocation ? '#fff' : 'var(--text-muted)'}; font-family: monospace;">
          <i data-lucide="map-pin" style="width: 14px; height: 14px; vertical-align: middle; margin-right: 4px;"></i>
          ${coordsText}
        </span>
        ${!hasLocation ? `
          <button class="filter-btn" id="btn-detect-loc" style="font-size: 0.7rem; padding: 4px 8px; color: var(--warning); border-color: rgba(245, 158, 11, 0.2);">
            Simulate GPS
          </button>
        ` : ''}
      </div>
    </div>

    <!-- Category -->
    <div class="form-group">
      <label>Category</label>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
        <button class="filter-btn cat-select-btn ${state.scannedCategory === 'roads' ? 'active' : ''}" data-cat="roads">Roads</button>
        <button class="filter-btn cat-select-btn ${state.scannedCategory === 'utilities' ? 'active' : ''}" data-cat="utilities">Utilities</button>
        <button class="filter-btn cat-select-btn ${state.scannedCategory === 'environment' ? 'active' : ''}" data-cat="environment">Nature</button>
        <button class="filter-btn cat-select-btn ${state.scannedCategory === 'sanitation' ? 'active' : ''}" data-cat="sanitation">Trash</button>
      </div>
    </div>

    <!-- Urgency / Severity -->
    <div class="form-group">
      <label>Hazard Severity</label>
      <div class="hazard-pills">
        <div class="hazard-pill low ${state.scannedUrgency === 'low' ? 'selected' : ''}" data-urgency="low">Low</div>
        <div class="hazard-pill medium ${state.scannedUrgency === 'medium' ? 'selected' : ''}" data-urgency="medium">Medium</div>
        <div class="hazard-pill high ${state.scannedUrgency === 'high' ? 'selected' : ''}" data-urgency="high">High</div>
      </div>
    </div>

    <!-- Submit Button -->
    <button class="btn-primary" id="btn-submit-issue" style="width: 100%; justify-content: center; margin-top: 8px;">
      <i data-lucide="send"></i> Submit Community Report
    </button>
  `;

  // --- Attach Event Listeners ---

  // Cancel Button
  form.querySelector("#form-cancel").addEventListener("click", () => {
    actions.toggleReporting(false);
  });

  // Category Selector Buttons
  form.querySelectorAll(".cat-select-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      form.querySelectorAll(".cat-select-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.scannedCategory = btn.getAttribute("data-cat");
    });
  });

  // Severity/Urgency Selector Buttons
  form.querySelectorAll(".hazard-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      form.querySelectorAll(".hazard-pill").forEach(p => p.classList.remove("selected"));
      pill.classList.add("selected");
      state.scannedUrgency = pill.getAttribute("data-urgency");
    });
  });

  // Geolocation Simulator
  const gpsBtn = form.querySelector("#btn-detect-loc");
  if (gpsBtn) {
    gpsBtn.addEventListener("click", () => {
      // Simulate nearby downtown coordinate
      actions.selectLocation(37.7749 + (Math.random() - 0.5) * 0.01, -122.4194 + (Math.random() - 0.5) * 0.01);
    });
  }

  // Clear Image Button
  const clearImgBtn = form.querySelector("#clear-image");
  if (clearImgBtn) {
    clearImgBtn.addEventListener("click", () => {
      actions.clearReportFormImage();
    });
  }

  // Demo Image Clicks (simulate AI Scanning)
  form.querySelectorAll(".demo-img-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent triggering parent dropzone click
      const demoType = btn.getAttribute("data-demo");
      
      let imageUrl = "";
      let title = "";
      let desc = "";
      let category = "";
      let urgency = "";

      if (demoType === "pothole") {
        imageUrl = "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=600";
        title = "Severe Pothole in Left Lane";
        desc = "Deep road indentation about 4 inches deep. Vehicles are braking suddenly to avoid it.";
        category = "roads";
        urgency = "high";
      } else if (demoType === "leak") {
        imageUrl = "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&q=80&w=600";
        title = "Water Sidewalk Flooding Leak";
        desc = "Continuous underground pipe leakage bubbling through concrete cracks.";
        category = "utilities";
        urgency = "medium";
      } else if (demoType === "garbage") {
        imageUrl = "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600";
        title = "Uncollected Trash Buildup";
        desc = "Commercial waste bins are full and garbage has spread across the sidewalk pathway.";
        category = "sanitation";
        urgency = "medium";
      }

      actions.startAiScanning(imageUrl, title, desc, category, urgency);
    });
  });

  // Submit action
  form.querySelector("#btn-submit-issue").addEventListener("click", () => {
    const titleVal = form.querySelector("#issue-title-input").value.trim();
    const descVal = form.querySelector("#issue-desc-input").value.trim();
    
    if (!titleVal) {
      alert("Please provide an issue title.");
      return;
    }
    if (!descVal) {
      alert("Please describe the issue.");
      return;
    }
    if (!state.newIssueLocation) {
      alert("Please select a location on the map, or click 'Simulate GPS'.");
      return;
    }

    const reportData = {
      title: titleVal,
      description: descVal,
      category: state.scannedCategory || "roads",
      urgency: state.scannedUrgency || "medium",
      image: state.selectedImage || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600"
    };

    actions.submitIssue(reportData);
  });

  return form;
}
