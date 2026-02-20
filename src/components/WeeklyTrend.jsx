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
  <span>{point.value} mentions on {point.category}</span>
);

function WeeklyTrend({ data }) {
  const todayVal = data[data.length - 1]?.count;

  return (
    <div className="card">
      <div className="card-title-row">
        <h3 className="card-title">Weekly Trend</h3>
        <span className="card-live-badge">Today: {todayVal}</span>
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
            labels={{ color: "#64748b", font: "11px sans-serif" }}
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
            type="column"
            data={data.map((d) => d.count)}
            color="#6366F1"
            gap={0.6}
            border={{ width: 0 }}
            borderRadius={4}
          />
        </ChartSeries>
      </Chart>
    </div>
  );
}

export default memo(WeeklyTrend, (prev, next) => {
  for (let i = 0; i < prev.data.length; i++) {
    if (prev.data[i].count !== next.data[i].count) return false;
  }
  return true;
});
