// MapView Component - Integrates Leaflet map with dark styling, markers, and click-to-report listeners

export function createMapView(state, actions) {
  const container = document.createElement("div");
  container.className = "map-panel";
  
  const isCitizen = state.role === "citizen";
  const hintText = isCitizen 
    ? `<i data-lucide="info"></i> Click anywhere on the map to report an issue at that location`
    : `<i data-lucide="shield"></i> View active issues. Switch to 'Citizen' mode to report issues.`;
  const hintClass = isCitizen ? "location-picker-indicator" : "location-picker-indicator pulse-info";

  container.innerHTML = `
    <div class="map-header">
      <h2><i data-lucide="map"></i> Interactive Neighborhood Map</h2>
      <div class="${hintClass}" id="map-hint">
        ${hintText}
      </div>
    </div>
    <div class="map-container-wrapper">
      <div id="map"></div>
    </div>
    <div class="map-legend">
      <div class="legend-item"><span class="legend-dot roads"></span> Roads & Potholes</div>
      <div class="legend-item"><span class="legend-dot utilities"></span> Utilities (Water/Lights)</div>
      <div class="legend-item"><span class="legend-dot environment"></span> Environment</div>
      <div class="legend-item"><span class="legend-dot sanitation"></span> Waste & Sanitation</div>
    </div>
  `;

  // Attach Leaflet Map initialization to the DOM element
  container.initMap = () => {
    const mapEl = document.getElementById("map");
    if (!mapEl) return;

    // Center map around the issues coordinates
    const map = L.map(mapEl).setView([37.7749, -122.4194], 14);

    // CartoDB Dark Matter Map Tiles
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    // Function to generate custom color-coded map markers using HTML & CSS
    const getMarkerIcon = (category, status) => {
      let color = "#8b5cf6"; // Default violet
      if (category === "roads") color = "#ef4444";      // Red
      if (category === "utilities") color = "#06b6d4";  // Cyan
      if (category === "environment") color = "#10b981"; // Green
      if (category === "sanitation") color = "#f59e0b";  // Amber

      let size = 14;
      let glow = color;
      
      // If resolved, make it semi-transparent and smaller
      if (status === "resolved") {
        size = 10;
        glow = "rgba(255, 255, 255, 0.2)";
      }

      return L.divIcon({
        className: "custom-div-icon",
        html: `<div style="
          background-color: ${color}; 
          width: ${size}px; 
          height: ${size}px; 
          border-radius: 50%; 
          border: 2px solid #fff; 
          box-shadow: 0 0 10px ${glow};"></div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2]
      });
    };

    // Render issue markers
    state.issues.forEach(issue => {
      // Filter issues based on active filters
      const catFilter = state.activeFilters.category;
      const statusFilter = state.activeFilters.status;
      
      if (catFilter !== "all" && issue.category !== catFilter) return;
      if (statusFilter !== "all" && issue.status !== statusFilter) return;

      const marker = L.marker([issue.lat, issue.lng], {
        icon: getMarkerIcon(issue.category, issue.status)
      }).addTo(map);

      // Popup layout and action
      const popupHtml = `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; color: #f3f4f6; min-width: 180px;">
          <h4 style="margin: 0 0 4px 0; font-size: 0.9rem; font-weight: 700;">${issue.title}</h4>
          <p style="margin: 0 0 8px 0; font-size: 0.75rem; color: #9ca3af; text-transform: capitalize;">Category: ${issue.category}</p>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
            <span style="font-size: 0.65rem; font-weight: 800; padding: 2px 6px; border-radius: 4px; text-transform: uppercase; 
              background: ${issue.status === 'resolved' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)'}; 
              color: ${issue.status === 'resolved' ? '#10b981' : '#f59e0b'};">
              ${issue.status}
            </span>
            <button class="map-popup-view-btn" data-issue-id="${issue.id}" style="
              background: #8b5cf6; 
              color: #fff; 
              border: none; 
              padding: 4px 10px; 
              border-radius: 4px; 
              font-size: 0.7rem; 
              font-weight: 600; 
              cursor: pointer;">
              Focus Feed
            </button>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);
      
      marker.on("popupopen", () => {
        const btn = document.querySelector(`.map-popup-view-btn[data-issue-id="${issue.id}"]`);
        if (btn) {
          btn.addEventListener("click", () => {
            actions.scrollToIssue(issue.id);
          });
        }
      });
    });

    // Add marker for temporary click selection if it exists
    if (state.newIssueLocation) {
      const clickMarker = L.marker([state.newIssueLocation.lat, state.newIssueLocation.lng], {
        icon: L.divIcon({
          className: "click-div-icon",
          html: `<div style="
            background-color: #f59e0b; 
            width: 16px; 
            height: 16px; 
            border-radius: 50%; 
            border: 2px dashed #fff; 
            box-shadow: 0 0 12px #f59e0b;
            animation: pulse-color 0.8s infinite alternate;"></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        })
      }).addTo(map);
      
      clickMarker.bindPopup('<b style="color: #fff; font-size: 0.8rem;">Reporting Spot Selected!</b>').openPopup();
    }

    // Map click handler (only for citizen)
    map.on("click", (e) => {
      if (state.role === "citizen") {
        const { lat, lng } = e.latlng;
        actions.selectLocation(lat, lng);
      }
    });
  };

  return container;
}
