import { memo } from "react";
import { SvgIcon } from "@progress/kendo-react-common";
import {
  bellIcon,
  clockIcon,
  checkCircleIcon,
  warningTriangleIcon,
} from "@progress/kendo-svg-icons";
import AnimatedNumber from "./AnimatedNumber";

function KpiCards({ pending, resolved, critical }) {
  const cards = [
    {
      label: "Pending",
      value: pending,
      animate: true,
      icon: bellIcon,
      color: "#F59E0B",
      bg: "rgba(245,158,11,0.12)",
    },
    {
      label: "Resolved Today",
      value: resolved,
      animate: true,
      icon: checkCircleIcon,
      color: "#10B981",
      bg: "rgba(16,185,129,0.12)",
    },
    {
      label: "Avg Response",
      value: "23 min",
      animate: false,
      icon: clockIcon,
      color: "#6366F1",
      bg: "rgba(99,102,241,0.12)",
    },
    {
      label: "Critical",
      value: critical,
      animate: true,
      icon: warningTriangleIcon,
      color: "#EF4444",
      bg: "rgba(239,68,68,0.12)",
    },
  ];

  return (
    <div className="kpi-row">
      {cards.map((c) => (
        <div className="kpi-card" key={c.label}>
          <div className="kpi-icon" style={{ background: c.bg }}>
            <SvgIcon icon={c.icon} size="large" style={{ color: c.color }} />
          </div>
          <div className="kpi-info">
            {c.animate ? (
              <AnimatedNumber value={c.value} className="kpi-value" />
            ) : (
              <span className="kpi-value">{c.value}</span>
            )}
            <span className="kpi-label">{c.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default memo(KpiCards);
