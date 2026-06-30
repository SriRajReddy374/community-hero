// Main Application Entry Point - Orchestrates State Management, Components, and the Render Loop

import { initialIssues, currentUser, dailyQuests, leaderboardUsers, predictiveInsights } from "./data/mockData.js";
import { createNavbar } from "./components/Navbar.js";
import { createDashboard } from "./components/Dashboard.js";
import { createMapView } from "./components/MapView.js";
import { createIssueForm } from "./components/IssueForm.js";
import { createIssueFeed } from "./components/IssueFeed.js";
import { createLeaderboard } from "./components/Leaderboard.js";
import { createAdminPortal } from "./components/AdminPortal.js";

// Global State
const state = {
  activeTab: "dashboard", // "dashboard" | "map" | "leaderboard"
  role: "citizen", // "citizen" | "admin" (Official)
  user: currentUser,
  issues: initialIssues,
  quests: dailyQuests,
  insights: predictiveInsights,
  leaderboardUsers: leaderboardUsers,
  selectedAdminIssueId: initialIssues[0]?.id || "",
  openCommentsIssueId: null,
  activeFilters: {
    category: "all",
    status: "all"
  },
  newIssueLocation: null, // { lat, lng }
  isReporting: false,
  selectedImage: null,
  aiScanning: false,
  aiScanProgress: 0,
  scannedCategory: "",
  scannedUrgency: "",
  scannedTitle: "",
  scannedDescription: ""
};

// Global State Actions
const actions = {
  setTab(tab) {
    state.activeTab = tab;
    // Reset temporary states when moving away
    if (tab !== "map") {
      state.isReporting = false;
      state.newIssueLocation = null;
    }
    render();
  },

  setRole(role) {
    state.role = role;
    render();
  },

  setFilter(type, value) {
    state.activeFilters[type] = value;
    render();
    // After re-rendering, we must re-initialize the map to apply filtering markers
    if (state.activeTab === "map" && state.role === "citizen") {
      initMapHook();
    }
  },

  selectLocation(lat, lng) {
    state.newIssueLocation = { lat, lng };
    state.isReporting = true;
    
    // Clear scanned fields on new location select
    state.scannedTitle = "";
    state.scannedDescription = "";
    state.scannedCategory = "";
    state.scannedUrgency = "";
    state.selectedImage = null;

    render();
    initMapHook(); // Redraw map to show click selection pin
  },

  toggleReporting(show) {
    state.isReporting = show;
    if (!show) {
      state.newIssueLocation = null;
      state.selectedImage = null;
      state.aiScanning = false;
    }
    render();
    if (state.activeTab === "map") {
      initMapHook();
    }
  },

  clearReportFormImage() {
    state.selectedImage = null;
    state.scannedCategory = "";
    state.scannedUrgency = "";
    render();
  },

  startAiScanning(imageUrl, title, desc, category, urgency) {
    state.selectedImage = imageUrl;
    state.aiScanning = true;
    state.aiScanProgress = 0;
    render();

    // Progress bar tick interval to simulate classification latency
    const interval = setInterval(() => {
      state.aiScanProgress += 10;
      
      const scanStatusText = document.getElementById("ai-status-text");
      const scanProgressFill = document.querySelector(".ai-scan-bar");
      if (scanStatusText) {
        scanStatusText.innerText = `AI Scanning: ${state.aiScanProgress}%`;
      }
      
      if (state.aiScanProgress >= 100) {
        clearInterval(interval);
        state.aiScanning = false;
        state.scannedTitle = `AI Suggested: ${title}`;
        state.scannedDescription = `[AI Auto-Scan Diagnostics]: ${desc}`;
        state.scannedCategory = category;
        state.scannedUrgency = urgency;
        
        // Award minor scanning bonus XP for testing AI feature
        actions.awardXp(15, "AI Scanner integration check");
        
        render();
      }
    }, 200);
  },

  submitIssue(reportData) {
    const newId = `issue-${state.issues.length + 1}`;
    const newIssue = {
      id: newId,
      title: reportData.title,
      description: reportData.description,
      category: reportData.category,
      urgency: reportData.urgency,
      lat: state.newIssueLocation.lat,
      lng: state.newIssueLocation.lng,
      reporter: state.user.name,
      reportedAt: "Just now",
      votes: 1,
      disputes: 0,
      userVoted: "verified", // Auto-vote yes on own issue
      image: reportData.image,
      comments: [],
      resolutionProof: null,
      status: "reported"
    };

    state.issues.unshift(newIssue);
    state.isReporting = false;
    state.newIssueLocation = null;
    state.selectedImage = null;

    // Check Daily Quests
    const reportQuest = state.quests.find(q => q.id === "q2");
    if (reportQuest && !reportQuest.completed) {
      reportQuest.progress += 1;
      if (reportQuest.progress >= reportQuest.target) {
        reportQuest.completed = true;
        actions.awardXp(reportQuest.reward, "Quest Completed: Enviro-Hero");
      }
    }

    // Award standard points
    actions.awardXp(100, "Reported community issue");
    state.user.points += 50;

    // Add to leaderboard points dynamically
    const meLeaderboard = state.leaderboardUsers.find(u => u.name.includes("You"));
    if (meLeaderboard) meLeaderboard.points += 50;

    alert(`🎉 Success! Issue reported. You earned 100 XP and 50 points!`);
    render();
  },

  voteIssue(id, type) {
    const issue = state.issues.find(i => i.id === id);
    if (!issue) return;

    if (issue.userVoted === type) {
      // Undo vote
      if (type === "verified") {
        issue.votes = Math.max(0, issue.votes - 1);
      } else {
        issue.disputes = Math.max(0, issue.disputes - 1);
      }
      issue.userVoted = null;
    } else {
      // Clear previous vote
      if (issue.userVoted === "verified") {
        issue.votes = Math.max(0, issue.votes - 1);
      } else if (issue.userVoted === "disputed") {
        issue.disputes = Math.max(0, issue.disputes - 1);
      }

      // Apply new vote
      issue.userVoted = type;
      if (type === "verified") {
        issue.votes += 1;
        actions.awardXp(20, "Verified local incident");
        
        // Progress quest
        const watchQuest = state.quests.find(q => q.id === "q1");
        if (watchQuest && !watchQuest.completed) {
          watchQuest.progress = Math.min(watchQuest.target, watchQuest.progress + 1);
          if (watchQuest.progress >= watchQuest.target) {
            watchQuest.completed = true;
            actions.awardXp(watchQuest.reward, "Quest Completed: Community Watch");
          }
        }
      } else {
        issue.disputes += 1;
        actions.awardXp(10, "Disputed report validity");
      }
    }

    // Automatic Promotion Rules (If upvotes reach 5, promote Reported -> Verified)
    if (issue.status === "reported" && issue.votes >= 5) {
      issue.status = "verified";
    }

    render();
    if (state.activeTab === "map" && state.role === "citizen") {
      initMapHook();
    }
  },

  addComment(id, text) {
    const issue = state.issues.find(i => i.id === id);
    if (!issue) return;

    const newComment = {
      id: `comment-${issue.comments.length + 1}`,
      author: state.user.name,
      text: text,
      time: "Just now"
    };

    issue.comments.push(newComment);
    actions.awardXp(10, "Commented on citizen report");
    render();
  },

  toggleComments(id) {
    state.openCommentsIssueId = state.openCommentsIssueId === id ? null : id;
    render();
  },

  scrollToIssue(id) {
    actions.setTab("map");
    setTimeout(() => {
      const card = document.getElementById(`issue-card-${id}`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth" });
        card.style.borderColor = "var(--primary)";
        card.style.boxShadow = "0 0 15px var(--primary-glow)";
        setTimeout(() => {
          card.style.borderColor = "var(--border-glass)";
          card.style.boxShadow = "var(--shadow-sm)";
        }, 2000);
      }
    }, 100);
  },

  selectAdminIssue(id) {
    state.selectedAdminIssueId = id;
    render();
  },

  updateIssueStatus(id, status) {
    const issue = state.issues.find(i => i.id === id);
    if (issue) {
      issue.status = status;
      alert(`💼 Dispatched status set to [${status.toUpperCase()}] for "${issue.title}".`);
      render();
    }
  },

  resolveIssue(id, notes, proofImage) {
    const issue = state.issues.find(i => i.id === id);
    if (!issue) return;

    issue.status = "resolved";
    issue.resolutionProof = {
      notes: notes,
      proofImage: proofImage,
      resolvedAt: "Just now"
    };

    // Reward the reporter of the issue (even if it is someone else, simulate network transaction)
    // If it was reported by the active user:
    if (issue.reporter === state.user.name) {
      actions.awardXp(200, "Your report has been successfully resolved!");
      state.user.points += 100;
      
      const meLeaderboard = state.leaderboardUsers.find(u => u.name.includes("You"));
      if (meLeaderboard) meLeaderboard.points += 100;
    } else {
      alert(`✅ Official report submitted! Author "${issue.reporter}" awarded resolution XP bonus.`);
    }

    // Reset selected admin ID to the next unresolved issue
    const nextUnresolved = state.issues.find(i => i.status !== "resolved");
    state.selectedAdminIssueId = nextUnresolved ? nextUnresolved.id : "";

    render();
  },

  awardXp(amount, reason) {
    state.user.xp += amount;
    console.log(`XP awarded: +${amount} for: ${reason}`);
    
    // Check level up condition
    if (state.user.xp >= state.user.maxXp) {
      state.user.level += 1;
      state.user.xp = state.user.xp - state.user.maxXp;
      
      // Auto unlock badge if level up
      if (state.user.level >= 4) {
        const legendBadge = state.user.badges.find(b => b.id === "b4");
        if (legendBadge) legendBadge.unlocked = true;
      }
      
      setTimeout(() => {
        alert(`🌟 LEVEL UP! You are now Level ${state.user.level}! Keep cleaning the streets, Community Hero! 🌟`);
      }, 500);
    }
  }
};

// Map hook reference so we can instantiate Leaflet safely after mounting
let initMapHook = () => {};
let initChartsHook = () => {};

// Global Render Coordinator
function render() {
  const appRoot = document.getElementById("app");
  if (!appRoot) return;

  appRoot.innerHTML = "";

  // 1. Render Navbar
  const navbar = createNavbar(state, actions);
  appRoot.appendChild(navbar);

  // 2. Create main body container
  const main = document.createElement("main");
  appRoot.appendChild(main);

  // 3. Render content depending on Active Role & Tab
  if (state.role === "admin") {
    // Official view has only one main view: Admin Portal
    const portal = createAdminPortal(state, actions);
    main.appendChild(portal);
  } else {
    // Citizen Mode view
    if (state.activeTab === "dashboard") {
      // Dashboard panel
      const dashboard = createDashboard(state, actions);
      main.appendChild(dashboard);
      initChartsHook = dashboard.initCharts;
    } else if (state.activeTab === "map") {
      // Map and Feed workspace
      const workspaceGrid = document.createElement("div");
      workspaceGrid.className = "workspace-grid";
      main.appendChild(workspaceGrid);

      // Left Column: Interactive Map
      const mapComponent = createMapView(state, actions);
      workspaceGrid.appendChild(mapComponent);
      initMapHook = mapComponent.initMap;

      // Right Column: Form Panel OR Feed Panel
      if (state.isReporting) {
        const formComponent = createIssueForm(state, actions);
        workspaceGrid.appendChild(formComponent);
      } else {
        const feedComponent = createIssueFeed(state, actions);
        workspaceGrid.appendChild(feedComponent);
      }
    } else if (state.activeTab === "leaderboard") {
      // Gamification profile panel
      const leaderboard = createLeaderboard(state, actions);
      main.appendChild(leaderboard);
    }
  }

  // 4. Render Footer
  const footer = document.createElement("footer");
  footer.innerHTML = `
    <p>&copy; 2026 Community Hero Platform. Encouraging transparency, collaboration, and civic pride.</p>
    <p style="margin-top: 4px; font-size: 0.75rem;">Powered by Hyperlocal Edge AI analytics.</p>
  `;
  appRoot.appendChild(footer);

  // 5. Initialize Lucide Icons across all rendered markup
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 6. Run post-render map and charts hooks
  if (state.role === "citizen") {
    if (state.activeTab === "map") {
      initMapHook();
    } else if (state.activeTab === "dashboard") {
      initChartsHook();
    }
  }
}

// Kickstart App
window.addEventListener("DOMContentLoaded", () => {
  render();
});
