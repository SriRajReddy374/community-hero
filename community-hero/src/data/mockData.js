// Mock database and data for the Community Hero Hyperlocal Solver

export const initialIssues = [
  {
    id: "issue-1",
    title: "Large Pothole on Main St",
    description: "Deep pothole in the middle lane of Main Street near 4th Avenue. Cars are swerving to avoid it, creating a major hazard.",
    category: "roads",
    urgency: "high",
    lat: 37.7765,
    lng: -122.4175,
    reporter: "Sarah Jenkins",
    reportedAt: "3 hours ago",
    votes: 8,
    disputes: 0,
    userVoted: null, // "verified" | "disputed" | null
    image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=600",
    comments: [
      { id: "c1", author: "Marcus Aurelius", text: "Almost damaged my suspension here this morning. Be careful!", time: "2 hours ago" },
      { id: "c2", author: "Emily Watson", text: "Reported this to the city website 3 days ago but no response. Glad it's here now.", time: "1 hour ago" }
    ],
    resolutionProof: null
  },
  {
    id: "issue-2",
    title: "Broken Water Leakage Pipe",
    description: "Water leaking constantly from the sidewalk pipe box. Sidewalk is flooded and slippery.",
    category: "utilities",
    urgency: "medium",
    lat: 37.7735,
    lng: -122.4215,
    reporter: "Dave Miller",
    reportedAt: "1 day ago",
    votes: 14,
    disputes: 1,
    userVoted: "verified",
    image: "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&q=80&w=600",
    comments: [
      { id: "c3", author: "Linda K.", text: "This is wasting gallons of clean drinking water every hour. Hope it gets fixed quick.", time: "18 hours ago" }
    ],
    resolutionProof: null
  },
  {
    id: "issue-3",
    title: "Overflowing Garbage Bin",
    description: "Public trash bin is completely full and trash is piling up on the floor. Attracting rodents.",
    category: "sanitation",
    urgency: "medium",
    lat: 37.7752,
    lng: -122.4190,
    reporter: "Carlos Ruiz",
    reportedAt: "5 hours ago",
    votes: 4,
    disputes: 0,
    userVoted: null,
    image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600",
    comments: [],
    resolutionProof: null
  },
  {
    id: "issue-4",
    title: "Damaged Streetlight (Flickering)",
    description: "Streetlight #24 is completely dark and the surrounding sidewalk is unsafe at night. Needs a new bulb.",
    category: "utilities",
    urgency: "low",
    lat: 37.7712,
    lng: -122.4150,
    reporter: "Jessica Chen",
    reportedAt: "2 days ago",
    votes: 5,
    disputes: 0,
    userVoted: null,
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=600",
    comments: [
      { id: "c4", author: "Officer Bob", text: "Added to police night patrol focus area until resolved.", time: "1 day ago" }
    ],
    resolutionProof: {
      proofImage: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=600",
      notes: "Bulb replaced and photocell unit upgraded. Completed by Public Works crew #4.",
      resolvedAt: "4 hours ago"
    }
  }
];

// Always mock resolved state so issue-4 displays as resolved
initialIssues[3].status = "resolved";
initialIssues[0].status = "reported";
initialIssues[1].status = "verified";
initialIssues[2].status = "inprogress";

export const currentUser = {
  name: "Alex Carter",
  level: 3,
  xp: 720,
  maxXp: 1000,
  points: 380,
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  badges: [
    { id: "b1", title: "Civic Reporter", desc: "Reported first issue", icon: "megaphone", unlocked: true },
    { id: "b2", title: "Verifier", desc: "Verified 5 community problems", icon: "shield-check", unlocked: true },
    { id: "b3", title: "Pothole Patrol", desc: "Successfully resolved road reports", icon: "truck", unlocked: true },
    { id: "b4", title: "Local Legend", desc: "Reach level 5 in contributions", icon: "award", unlocked: false }
  ]
};

export const dailyQuests = [
  { id: "q1", title: "Community Watch", desc: "Verify or dispute 2 local issues", reward: 50, progress: 1, target: 2, completed: false },
  { id: "q2", title: "Enviro-Hero", desc: "Report an environmental or waste issue", reward: 100, progress: 0, target: 1, completed: false },
  { id: "q3", title: "Helpful Neighbor", desc: "Leave a comment on any pending issue", reward: 25, progress: 1, target: 1, completed: true }
];

export const leaderboardUsers = [
  { name: "Jessica Chen", level: 6, points: 1420, avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150", active: true },
  { name: "Dave Miller", level: 5, points: 1180, avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150", active: false },
  { name: "Alex Carter (You)", level: 3, points: 720, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", active: true },
  { name: "Sarah Jenkins", level: 3, points: 640, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", active: false },
  { name: "Carlos Ruiz", level: 2, points: 390, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150", active: false }
];

export const predictiveInsights = [
  {
    id: "pi-1",
    title: "Seasonal Waste Buildup",
    desc: "AI Predicts 35% higher waste volume near parks next weekend due to scheduled local festival. Sanitation crew recommended."
  },
  {
    id: "pi-2",
    title: "Pothole Risk Area",
    desc: "Heavy rainfall forecast on Thursday has triggered a high-risk warning for pothole formation on Elm Avenue due to asphalt wear."
  },
  {
    id: "pi-3",
    title: "Lighting Anomaly",
    desc: "Smart grid analytics detected minor voltage fluctuations in District 3 streetlights, hinting at potential bulb failure in 48-72h."
  }
];

export const chartAnalyticsData = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  reported: [45, 52, 60, 48, 70, 85],
  resolved: [30, 42, 55, 45, 62, 78],
  predictions: [95, 110, 80] // Jul, Aug, Sep simulated
};
