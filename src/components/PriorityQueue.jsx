import { useState, useRef, useEffect, useLayoutEffect, useCallback } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { SvgIcon } from "@progress/kendo-react-common";
import { checkIcon, eyeIcon } from "@progress/kendo-svg-icons";

const urgencyConfig = {
  critical: { label: "Critical", color: "#EF4444", bg: "rgba(239,68,68,0.15)" },
  high: { label: "High", color: "#F59E0B", bg: "rgba(245,158,11,0.15)" },
  medium: { label: "Medium", color: "#6366F1", bg: "rgba(99,102,241,0.15)" },
  low: { label: "Low", color: "#64748b", bg: "rgba(100,116,139,0.15)" },
};

export default function LiveFeed({ items, newIds, onResolve }) {
  const [filter, setFilter] = useState("all");
  const feedRef = useRef(null);

  // FLIP animation refs
  const itemRefs = useRef(new Map());
  const prevPositions = useRef(new Map());

  const filtered = filter === "all" ? items : items.filter((i) => i.urgency === filter);

  // Before DOM updates, snapshot current positions
  useLayoutEffect(() => {
    const positions = new Map();
    itemRefs.current.forEach((el, id) => {
      if (el) {
        positions.set(id, el.getBoundingClientRect());
      }
    });
    prevPositions.current = positions;
  });

  // After DOM updates, animate from old position to new position
  useEffect(() => {
    itemRefs.current.forEach((el, id) => {
      if (!el) return;
      const prev = prevPositions.current.get(id);
      const curr = el.getBoundingClientRect();

      if (prev) {
        // Existing item moved — animate the delta
        const dy = prev.top - curr.top;
        if (Math.abs(dy) > 1) {
          el.style.transform = `translateY(${dy}px)`;
          el.style.transition = "none";

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              el.style.transform = "";
              el.style.transition = "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
            });
          });
        }
      } else if (newIds.has(id)) {
        // Brand new item — slide in from top + fade
        el.style.opacity = "0";
        el.style.transform = "translateY(-20px) scale(0.97)";
        el.style.transition = "none";

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0) scale(1)";
            el.style.transition =
              "opacity 0.4s ease-out, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
          });
        });
      }
    });
  });

  // Store ref for each item
  const setItemRef = useCallback((id, el) => {
    if (el) {
      itemRefs.current.set(id, el);
    } else {
      itemRefs.current.delete(id);
    }
  }, []);

  return (
    <div className="card card-full">
      <div className="queue-header">
        <div className="queue-header-left">
          <h3 className="card-title">Live Feed</h3>
          <span className="live-indicator">
            <span className="live-dot" />
            Live
          </span>
        </div>
        <div className="queue-filters">
          {["all", "critical", "high", "medium", "low"].map((f) => (
            <button
              key={f}
              className={`queue-filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
              style={
                filter === f && f !== "all"
                  ? { background: urgencyConfig[f]?.bg, color: urgencyConfig[f]?.color, borderColor: urgencyConfig[f]?.color }
                  : {}
              }
            >
              {f === "all" ? "All" : urgencyConfig[f].label}
            </button>
          ))}
        </div>
      </div>

      <div className="feed-list" ref={feedRef}>
        {filtered.map((item) => {
          const uc = urgencyConfig[item.urgency];
          const isNew = newIds.has(item.id);
          return (
            <div
              key={item.id}
              ref={(el) => setItemRef(item.id, el)}
              className={`feed-item ${isNew ? "feed-item-new" : ""}`}
            >
              <div className="feed-urgency-bar" style={{ background: uc.color }} />
              <div className="feed-item-body">
                <div className="feed-item-row1">
                  <span className="feed-source">
                    {item.sourceIcon} {item.source}
                  </span>
                  <span
                    className="feed-urgency-tag"
                    style={{ background: uc.bg, color: uc.color }}
                  >
                    {uc.label}
                  </span>
                  <span className="feed-time">{item.time}</span>
                </div>
                <h4 className="feed-title">{item.title}</h4>
                <p className="feed-from">{item.from}</p>
                <p className="feed-snippet">{item.snippet}</p>
                <div className="feed-actions">
                  <Button
                    size="small"
                    fillMode="flat"
                    onClick={() => onResolve(item.id)}
                    svgIcon={checkIcon}
                    style={{ color: "#10B981" }}
                  >
                    Resolve
                  </Button>
                  <Button
                    size="small"
                    fillMode="flat"
                    svgIcon={eyeIcon}
                    style={{ color: "#64748b" }}
                  >
                    View
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="queue-empty">Nothing here — you're all caught up!</div>
        )}
      </div>
    </div>
  );
}
