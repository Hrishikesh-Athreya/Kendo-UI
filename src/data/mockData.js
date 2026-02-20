// ===== Source config =====
export const sourceConfig = [
  { name: "Slack", icon: "💬", color: "#E01E5A" },
  { name: "Email", icon: "📧", color: "#4285F4" },
  { name: "Jira", icon: "🎫", color: "#0052CC" },
  { name: "Google Docs", icon: "📄", color: "#34A853" },
  { name: "GitHub", icon: "🐙", color: "#8B5CF6" },
  { name: "Notion", icon: "📝", color: "#E8EAED" },
];

// ===== Initial timeline (last 24h, hourly) =====
export const buildTimeline = () => {
  const now = new Date();
  const data = [];
  for (let i = 23; i >= 0; i--) {
    const hour = new Date(now);
    hour.setHours(now.getHours() - i, 0, 0, 0);
    const h = hour.getHours();
    let base = 0;
    if (h >= 9 && h <= 12) base = 6 + Math.floor(Math.random() * 6);
    else if (h >= 14 && h <= 17) base = 4 + Math.floor(Math.random() * 5);
    else if (h >= 7 && h <= 20) base = 1 + Math.floor(Math.random() * 3);
    else base = Math.floor(Math.random() * 2);
    data.push({
      time: hour,
      mentions: base,
      label: hour.toLocaleTimeString("en-US", { hour: "numeric", hour12: true }),
    });
  }
  return data;
};

// ===== Weekly heatmap (day x hour) =====
export const heatmapData = (() => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17];
  const data = [];
  const patterns = {
    Mon: [3, 7, 9, 4, 2, 6, 8, 5, 2],
    Tue: [5, 8, 6, 3, 1, 7, 9, 6, 3],
    Wed: [4, 6, 10, 5, 2, 5, 7, 4, 1],
    Thu: [6, 9, 7, 4, 3, 8, 6, 5, 2],
    Fri: [2, 5, 6, 3, 1, 4, 3, 2, 1],
  };
  days.forEach((day) => {
    hours.forEach((hour, idx) => {
      data.push({
        day,
        hour: `${hour > 12 ? hour - 12 : hour}${hour >= 12 ? "p" : "a"}`,
        value: patterns[day][idx],
      });
    });
  });
  return { data, days, hours };
})();

// ===== Initial feed items =====
export const initialFeedItems = [
  {
    id: 1,
    title: "Q4 Budget Review — need your sign-off",
    source: "Email",
    sourceIcon: "📧",
    from: "Lisa Chen (Finance)",
    urgency: "critical",
    time: "12 min ago",
    snippet: "Hi, the board meeting is at 3pm and we still need your approval on the revised numbers...",
  },
  {
    id: 2,
    title: "#platform-eng: deployment pipeline is failing",
    source: "Slack",
    sourceIcon: "💬",
    from: "@devops-team",
    urgency: "critical",
    time: "18 min ago",
    snippet: "@you The CI/CD pipeline has been red for 2 hours. Multiple PRs are blocked...",
  },
  {
    id: 3,
    title: "PLAT-2847: API rate limiting breaking mobile app",
    source: "Jira",
    sourceIcon: "🎫",
    from: "Marcus Rivera",
    urgency: "high",
    time: "34 min ago",
    snippet: "Assigned to you — P1 incident. Mobile users experiencing 429 errors on feed refresh...",
  },
  {
    id: 4,
    title: "PR #1294: Refactor auth middleware",
    source: "GitHub",
    sourceIcon: "🐙",
    from: "Sarah Kim",
    urgency: "high",
    time: "1 hr ago",
    snippet: "Requested your review. 847 additions, 312 deletions across 14 files...",
  },
  {
    id: 5,
    title: "#design-review: New onboarding flow mocks",
    source: "Slack",
    sourceIcon: "💬",
    from: "@jenny.wu",
    urgency: "medium",
    time: "1.5 hrs ago",
    snippet: "@you Can you take a look at the updated wireframes? Need eng feasibility check...",
  },
  {
    id: 6,
    title: "Q1 Planning Doc — comments need resolution",
    source: "Google Docs",
    sourceIcon: "📄",
    from: "Alex Thompson",
    urgency: "medium",
    time: "2 hrs ago",
    snippet: "3 open threads assigned to you in the Q1 roadmap planning document...",
  },
  {
    id: 7,
    title: "PLAT-2831: Database migration strategy",
    source: "Jira",
    sourceIcon: "🎫",
    from: "Dev Patel",
    urgency: "medium",
    time: "2.5 hrs ago",
    snippet: "Mentioned in comment: 'Would love @you's input on the rollback strategy here'...",
  },
  {
    id: 8,
    title: "#watercooler: Team lunch poll",
    source: "Slack",
    sourceIcon: "💬",
    from: "@team-social",
    urgency: "low",
    time: "3 hrs ago",
    snippet: "Vote for Friday lunch spot! Current leader: Thai Palace 🍜...",
  },
  {
    id: 9,
    title: "Sprint Retrospective Notes",
    source: "Notion",
    sourceIcon: "📝",
    from: "PM Team",
    urgency: "low",
    time: "4 hrs ago",
    snippet: "Action item assigned: Investigate flaky test suite in CI environment...",
  },
  {
    id: 10,
    title: "Weekly Engineering Newsletter",
    source: "Email",
    sourceIcon: "📧",
    from: "eng-all@company.com",
    urgency: "low",
    time: "5 hrs ago",
    snippet: "This week: New monitoring dashboards, team updates, and upcoming tech talks...",
  },
];

// ===== Incoming notifications stream (loops forever) =====
export const incomingStream = [
  {
    title: "New comment on your PR #1301",
    source: "GitHub",
    sourceIcon: "🐙",
    from: "Tom Zhang",
    urgency: "medium",
    snippet: "\"Can we add a unit test for the edge case where the token is expired?\"",
  },
  {
    title: "#incidents: Staging DB connection pool exhausted",
    source: "Slack",
    sourceIcon: "💬",
    from: "@infra-alerts",
    urgency: "critical",
    snippet: "Connection pool at 100% — staging environment is unresponsive. @you are you seeing this?",
  },
  {
    title: "Meeting invite: Architecture Review",
    source: "Email",
    sourceIcon: "📧",
    from: "VP Engineering",
    urgency: "high",
    snippet: "Rescheduled to 2pm today. Please review the RFC doc before joining.",
  },
  {
    title: "PLAT-2901: Flaky integration tests",
    source: "Jira",
    sourceIcon: "🎫",
    from: "QA Bot",
    urgency: "medium",
    snippet: "3 tests failed intermittently on the release branch. Need investigation before deploy.",
  },
  {
    title: "#general: Company all-hands tomorrow",
    source: "Slack",
    sourceIcon: "💬",
    from: "@ceo",
    urgency: "low",
    snippet: "Reminder: All-hands at 10am. Q&A session included — submit questions in the thread.",
  },
  {
    title: "Design system tokens updated",
    source: "Notion",
    sourceIcon: "📝",
    from: "Design Ops",
    urgency: "low",
    snippet: "Color tokens v2.3 published. Please update your component libraries.",
  },
  {
    title: "Security scan: 2 new vulnerabilities detected",
    source: "GitHub",
    sourceIcon: "🐙",
    from: "Dependabot",
    urgency: "high",
    snippet: "Critical severity in lodash@4.17.20. Automated PR created for upgrade.",
  },
  {
    title: "Client escalation — API SLA breach",
    source: "Email",
    sourceIcon: "📧",
    from: "Account Manager",
    urgency: "critical",
    snippet: "Acme Corp reporting 15% error rate on their integration. Need eng investigation ASAP.",
  },
  {
    title: "#backend: Redis cluster failover completed",
    source: "Slack",
    sourceIcon: "💬",
    from: "@sre-team",
    urgency: "medium",
    snippet: "Failover to secondary cluster successful. Monitoring for any residual issues.",
  },
  {
    title: "Quarterly OKR check-in due",
    source: "Google Docs",
    sourceIcon: "📄",
    from: "People Ops",
    urgency: "low",
    snippet: "Please update your Q4 OKR progress in the shared document by EOD Friday.",
  },
  {
    title: "PR #1307: Add rate limiter to public API",
    source: "GitHub",
    sourceIcon: "🐙",
    from: "Nina Patel",
    urgency: "high",
    snippet: "Requested your review. Implements token bucket algorithm with Redis backing store.",
  },
  {
    title: "#frontend: React 19 migration plan",
    source: "Slack",
    sourceIcon: "💬",
    from: "@frontend-lead",
    urgency: "medium",
    snippet: "@you thoughts on the migration timeline? We're targeting next sprint.",
  },
];

// ===== Trend data (mentions per day, last 7 days) =====
export const weeklyTrend = (() => {
  const data = [];
  const counts = [28, 35, 42, 31, 47, 38, 36];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    data.push({
      date: d,
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      count: counts[6 - i],
    });
  }
  return data;
})();
