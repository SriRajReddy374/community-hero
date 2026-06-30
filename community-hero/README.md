# Community Hero - Hyperlocal Problem Solver

Community Hero is a modern, collaborative citizen engagement platform that empowers citizens to identify, report, verify, and resolve hyperlocal community issues (such as potholes, water leaks, broken streetlights, and waste management concerns). The solution is designed to encourage transparency, accountability, and active civic participation.

This project is a fully-functional, highly interactive client-side web application built using **modern ES Modules (ESM)**, **Vanilla CSS**, and CDN-loaded libraries. It runs directly in the browser with **no compile steps** or complex Node.js installations required, making it perfect for rapid hackathon evaluation.

---

## 🌟 Key Features

1. **Impact Dashboard & Smart Insights**:
   - Dynamic KPIs tracking resolved issues, active hazards, community points, and active citizen heroes.
   - Interactive line graphs showing monthly resolution trends and category breakdown charts using **Chart.js**.
   - AI-driven predictive insights highlighting predicted seasonal waste buildup and upcoming weather-related pothole hazards.

2. **Interactive Dark-themed Map (Leaflet)**:
   - Customized Leaflet map rendered using a sleek **CartoDB Dark Matter** skin to fit the visual design.
   - Live location selector: clicking anywhere on the map drops a temporary pin and opens the reporting form pre-filled with those coordinates.
   - Issues are plotted as color-coded pins (Red: Roads, Cyan: Utilities, Green: Nature, Orange: Trash) with interactive popup summaries.

3. **Smart Reporting Form & AI Classification Simulator**:
   - Drag-and-drop simulated file selection.
   - Includes **three preset Demo buttons (Pothole, Water Leak, and Garbage Bin)** that trigger an interactive **AI scanning animation** (scanning bar overlay with real-time percentage text), which automatically suggests the category, hazard level, title, and descriptive tags.
   - Seamless GPS coordinate link.

4. **Issue Feed & Verification**:
   - Filter issues by category and status.
   - **Community Upvoting**: citizens can "Verify" or "Dispute" issues. Issues reaching 5 verifications are automatically promoted to "Verified" status.
   - Detailed commenting section for civic discussion.

5. **Gamification Profile & Quests**:
   - Hero Profile displaying level, points, and XP progress bar (exceeding 1000 XP triggers a Level Up event!).
   - Achievements system showing unlocked and locked badges (e.g., "Civic Reporter", "Pothole Patrol").
   - Daily Quests list (e.g., "Verify 2 local issues") that track progress and award bonus XP on completion.
   - Real-time Global Leaderboard tracking top contributors.

6. **Municipality Official Portal**:
   - Role switcher widget (Citizen vs. City Official) on the navbar.
   - Officials can review active reports, dispatch status updates ("In Progress"), and submit **Resolution Proof** reports (attaching closing notes and proof images).
   - Resolving an issue updates the public feed card with proof details and automatically awards **+200 XP and +100 points** to the reporting citizen.

---

## 🛠️ Technology Stack
- **Structure**: Semantic HTML5.
- **Logic**: ES6 JavaScript Modules (native ESM components system).
- **Styling**: Vanilla CSS3 (dynamic HSL custom properties, glassmorphism, responsive grids, micro-animations).
- **Iconography**: [Lucide Icons](https://lucide.dev/) (rendered client-side).
- **Mapping**: [Leaflet.js](https://leafletjs.com/) with CartoDB Dark Matter tiles.
- **Analytics**: [Chart.js](https://www.chartjs.org/) for responsive canvas charts.

---

## 🚀 How to Run the Project Locally

Because the application uses native JavaScript modules, browsers block them when opened directly via the `file://` protocol due to security (CORS) rules. To run it, you must serve it over a local server.

### Method 1: Python Web Server (Easiest)
If you have Python installed, simply double-click the **`run.bat`** file in the root directory. 
Alternatively, run the following command in your terminal inside the project directory:
```bash
python -m http.server 8000
```
Then, open your browser and navigate to: **`http://localhost:8000`**

### Method 2: Node.js (Vite / Live Server)
If you prefer Node.js, you can install any static server globally and run it:
```bash
npm install -g live-server
live-server
```

---

## 📂 Project Structure
```
community-hero/
├── index.html         # Main entry point and CDN links
├── run.bat            # Quick execution script for Windows
├── README.md          # Project documentation
└── src/
    ├── app.js         # Central coordinator & State store
    ├── data/
    │   └── mockData.js # Database arrays for issues, quests, profile, charts
    ├── styles/
    │   └── main.css   # Dynamic styling system (dark mode, layout grids)
    └── components/
        ├── Navbar.js  # Header layout and role/tab routes
        ├── MapView.js # Leaflet maps, marker rendering, click detection
        ├── IssueForm.js # Presets selector & AI scanner simulator
        ├── IssueFeed.js # Cards layout, voting buttons, comments input
        ├── Dashboard.js # KPIs and Chart.js integrations
        ├── Leaderboard.js # Achievements grid, quests list, top scores
        └── AdminPortal.js # Municipality work dashboard and resolver proof
```

---

## 📤 Pushing the Project to GitHub

To submit this project to your hackathon, you can easily host it on GitHub.

1. **Create a new repository** on [GitHub](https://github.com/new). Name it `community-hero`. Leave all checkbox options blank.
2. Open your terminal in the `community-hero` directory and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Community Hero Hyperlocal Solver"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/community-hero.git
   git push -u origin main
   ```
3. **Enable Free Hosting**: Go to your repository settings on GitHub, select **Pages** from the sidebar, set the build branch to `main` (root directory), and click Save. Within minutes, your hackathon submission will be live on the web!
