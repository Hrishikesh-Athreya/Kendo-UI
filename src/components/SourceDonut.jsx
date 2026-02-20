import { memo } from "react";
import {
  Chart,
  ChartSeries,
  ChartSeriesItem,
  ChartLegend,
  ChartPlotArea,
} from "@progress/kendo-react-charts";
import "hammerjs";
import AnimatedNumber from "./AnimatedNumber";

function SourceDonut({ data, total }) {
  return (
    <div className="card">
      <h3 className="card-title">Mentions by Source</h3>
      <Chart
        style={{ height: 280 }}
        chartArea={{ background: "transparent" }}
        transitions={true}
      >
        <ChartPlotArea background="transparent" />
        <ChartLegend position="bottom" labels={{ color: "#94a3b8" }} />
        <ChartSeries>
          <ChartSeriesItem
            type="donut"
            data={data}
            categoryField="source"
            field="value"
            colorField="color"
            holeSize={60}
            padding={0}
            labels={{ visible: false }}
            overlay={{ gradient: "none" }}
          />
        </ChartSeries>
      </Chart>
      <div className="donut-center-label">
        <AnimatedNumber value={total} className="donut-total" />
        <span className="donut-sub">total</span>
      </div>
    </div>
  );
}

export default memo(SourceDonut, (prev, next) => {
  if (prev.total !== next.total) return false;
  for (let i = 0; i < prev.data.length; i++) {
    if (prev.data[i].value !== next.data[i].value) return false;
  }
  return true;
});
