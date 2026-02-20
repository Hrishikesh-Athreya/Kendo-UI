import { memo } from "react";

function SourceCards({ sources }) {
  return (
    <div className="source-cards">
      {sources.map((s) => (
        <div key={s.name} className="source-card">
          <span className="source-icon">{s.icon}</span>
          <span className="source-count" style={{ color: s.color }}>
            {s.count}
          </span>
          <span className="source-name">{s.name}</span>
        </div>
      ))}
    </div>
  );
}

export default memo(SourceCards, (prev, next) => {
  for (let i = 0; i < prev.sources.length; i++) {
    if (prev.sources[i].count !== next.sources[i].count) return false;
  }
  return true;
});
