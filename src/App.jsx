import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import KpiCards from "./components/KpiCards";
import SourceCards from "./components/SourceCards";
import AttentionScore from "./components/AttentionScore";
import SourceDonut from "./components/SourceDonut";
import UrgencyTimeline from "./components/UrgencyTimeline";
import WeeklyTrend from "./components/WeeklyTrend";
import Heatmap from "./components/Heatmap";
import LiveFeed from "./components/PriorityQueue";
import {
  sourceConfig,
  initialFeedItems,
  incomingStream,
  buildTimeline,
  weeklyTrend as initialWeeklyTrend,
} from "./data/mockData";

function App() {
  const [feedItems, setFeedItems] = useState(initialFeedItems);
  const [newIds, setNewIds] = useState(new Set());
  const [timeline, setTimeline] = useState(buildTimeline);
  const [resolvedCount, setResolvedCount] = useState(41);
  const [weeklyData, setWeeklyData] = useState(initialWeeklyTrend);
  const streamIdx = useRef(0);
  const nextId = useRef(100);

  // Memoize derived data so charts only re-render when values actually change
  const sourceCounts = useMemo(() => {
    const counts = {};
    sourceConfig.forEach((s) => (counts[s.name] = 0));
    feedItems.forEach((item) => {
      if (counts[item.source] !== undefined) counts[item.source]++;
    });
    return sourceConfig.map((s) => ({ ...s, count: counts[s.name] }));
  }, [feedItems]);

  const donutData = useMemo(
    () =>
      sourceCounts.map((s) => ({
        source: s.name === "Google Docs" ? "Docs" : s.name,
        value: s.count,
        color: s.color,
      })),
    [sourceCounts]
  );

  const pendingCount = feedItems.length;
  const criticalCount = useMemo(
    () => feedItems.filter((i) => i.urgency === "critical").length,
    [feedItems]
  );

  // Incoming notification every 6 seconds (loops through stream)
  useEffect(() => {
    const interval = setInterval(() => {
      const template = incomingStream[streamIdx.current % incomingStream.length];
      streamIdx.current++;
      const id = nextId.current++;
      const notif = { ...template, id, time: "Just now" };

      setFeedItems((prev) => [notif, ...prev]);
      setNewIds((prev) => new Set(prev).add(id));

      // Bump the last timeline bar
      setTimeline((prev) => {
        const updated = [...prev];
        const last = { ...updated[updated.length - 1] };
        last.mentions += 1;
        updated[updated.length - 1] = last;
        return updated;
      });

      // Bump today's weekly bar
      setWeeklyData((prev) => {
        const updated = [...prev];
        const last = { ...updated[updated.length - 1] };
        last.count += 1;
        updated[updated.length - 1] = last;
        return updated;
      });

      // Clear "new" highlight after 3s
      setTimeout(() => {
        setNewIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }, 3000);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleResolve = useCallback((id) => {
    setFeedItems((prev) => prev.filter((i) => i.id !== id));
    setResolvedCount((c) => c + 1);
  }, []);

  const now = new Date();
  const greeting =
    now.getHours() < 12
      ? "Good morning"
      : now.getHours() < 18
        ? "Good afternoon"
        : "Good evening";

  return (
    <div className="dashboard">
      <header className="dash-header">
        <div>
          <h1 className="dash-title">Attention Dashboard</h1>
          <p className="dash-subtitle">
            {greeting} — here's where you're needed right now.
          </p>
        </div>
        <div className="dash-time">
          {now.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
          })}
        </div>
      </header>

      <SourceCards sources={sourceCounts} />
      <KpiCards
        pending={pendingCount}
        resolved={resolvedCount}
        critical={criticalCount}
      />

      <div className="dash-grid-2">
        <AttentionScore pending={pendingCount} />
        <SourceDonut data={donutData} total={pendingCount} />
      </div>

      <UrgencyTimeline data={timeline} />

      <div className="dash-grid-2">
        <WeeklyTrend data={weeklyData} />
        <Heatmap />
      </div>

      <LiveFeed
        items={feedItems}
        newIds={newIds}
        onResolve={handleResolve}
      />
    </div>
  );
}

export default App;
