import { memo } from "react";
import { ArcGauge } from "@progress/kendo-react-gauges";
import AnimatedNumber from "./AnimatedNumber";

const getScoreLabel = (s) => {
  if (s >= 80) return { text: "Overloaded", color: "#EF4444" };
  if (s >= 60) return { text: "Busy", color: "#F59E0B" };
  if (s >= 35) return { text: "Moderate", color: "#6366F1" };
  return { text: "Light", color: "#10B981" };
};

const arcColors = [
  { from: 0, to: 35, color: "#10B981" },
  { from: 35, to: 60, color: "#6366F1" },
  { from: 60, to: 80, color: "#F59E0B" },
  { from: 80, to: 100, color: "#EF4444" },
];

function AttentionScore({ pending }) {
  const score = Math.min(100, Math.round((pending / 50) * 100));
  const { text, color } = getScoreLabel(score);

  return (
    <div className="card attention-score-card">
      <h3 className="card-title">Attention Load</h3>
      <div className="gauge-wrapper">
        <ArcGauge
          value={score}
          transitions={true}
          colors={arcColors}
          scale={{
            min: 0,
            max: 100,
            majorTicks: { visible: false },
            minorTicks: { visible: false },
            labels: { visible: false },
          }}
          style={{ width: "100%", height: 180 }}
        />
        <div className="gauge-center">
          <AnimatedNumber value={score} className="gauge-value" style={{ color }} />
          <span className="gauge-label" style={{ color }}>{text}</span>
        </div>
      </div>
    </div>
  );
}

export default memo(AttentionScore);
