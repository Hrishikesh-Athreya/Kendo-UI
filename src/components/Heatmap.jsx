import { heatmapData } from "../data/mockData";

const getColor = (value) => {
  if (value <= 1) return "#1e293b";
  if (value <= 3) return "#312e81";
  if (value <= 5) return "#4338ca";
  if (value <= 7) return "#6366f1";
  if (value <= 9) return "#818cf8";
  return "#a5b4fc";
};

import { memo } from "react";

function Heatmap() {
  const { data, days, hours } = heatmapData;

  return (
    <div className="card card-wide">
      <h3 className="card-title">Busiest Hours This Week</h3>
      <div className="heatmap-container">
        {/* Hour labels across top */}
        <div className="heatmap-row heatmap-header">
          <div className="heatmap-day-label" />
          {hours.map((h) => (
            <div key={h} className="heatmap-hour-label">
              {h > 12 ? h - 12 : h}{h >= 12 ? "p" : "a"}
            </div>
          ))}
        </div>
        {/* Data rows */}
        {days.map((day) => (
          <div key={day} className="heatmap-row">
            <div className="heatmap-day-label">{day}</div>
            {hours.map((hour, idx) => {
              const cell = data.find(
                (d) => d.day === day && d.hour === `${hour > 12 ? hour - 12 : hour}${hour >= 12 ? "p" : "a"}`
              );
              return (
                <div
                  key={hour}
                  className="heatmap-cell"
                  style={{ background: getColor(cell?.value || 0) }}
                  title={`${day} ${hour > 12 ? hour - 12 : hour}${hour >= 12 ? "pm" : "am"}: ${cell?.value || 0} pings`}
                >
                  {cell?.value > 0 && (
                    <span className="heatmap-value">{cell.value}</span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
        {/* Legend */}
        <div className="heatmap-legend">
          <span>Less</span>
          {[1, 3, 5, 7, 9].map((v) => (
            <div key={v} className="heatmap-legend-cell" style={{ background: getColor(v) }} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

export default memo(Heatmap);
