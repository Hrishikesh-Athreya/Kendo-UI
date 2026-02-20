import { memo } from "react";
import {
  Chart,
  ChartSeries,
  ChartSeriesItem,
  ChartCategoryAxis,
  ChartCategoryAxisItem,
  ChartValueAxis,
  ChartValueAxisItem,
  ChartTooltip,
} from "@progress/kendo-react-charts";
import "hammerjs";

const tooltipRender = ({ point }) => (
  <span>{point.value} mentions at {point.category}</span>
);

function UrgencyTimeline({ data }) {
  const lastVal = data[data.length - 1]?.mentions;

  return (
    <div className="card card-wide">
      <div className="card-title-row">
        <h3 className="card-title">Attention Requests — Last 24 Hours</h3>
        <span className="card-live-badge">Now: {lastVal}</span>
      </div>
      <Chart
        style={{ height: 240 }}
        chartArea={{ background: "transparent" }}
        transitions={true}
      >
        <ChartTooltip render={tooltipRender} />
        <ChartCategoryAxis>
          <ChartCategoryAxisItem
            categories={data.map((d) => d.label)}
            labels={{
              color: "#64748b",
              rotation: "auto",
              step: 2,
              font: "11px sans-serif",
            }}
            line={{ color: "#334155" }}
            majorGridLines={{ visible: false }}
          />
        </ChartCategoryAxis>
        <ChartValueAxis>
          <ChartValueAxisItem
            labels={{ color: "#64748b", font: "11px sans-serif" }}
            line={{ visible: false }}
            majorGridLines={{ color: "#1e293b" }}
            min={0}
          />
        </ChartValueAxis>
        <ChartSeries>
          <ChartSeriesItem
            type="area"
            data={data.map((d) => d.mentions)}
            color="#6366F1"
            line={{ style: "smooth", width: 2.5 }}
            opacity={0.25}
            markers={{ visible: false }}
          />
        </ChartSeries>
      </Chart>
    </div>
  );
}

export default memo(UrgencyTimeline, (prev, next) => {
  if (prev.data.length !== next.data.length) return false;
  for (let i = 0; i < prev.data.length; i++) {
    if (prev.data[i].mentions !== next.data[i].mentions) return false;
  }
  return true;
});
