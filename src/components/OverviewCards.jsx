import "../styles/OverviewCards.css";

function OverviewCards({metrics}) {
  return (
    <div>
      <h2 className="section-title">
        Overview
      </h2>

      <div className="overview-grid">
        {metrics.map(metric => (
          <div
            className="overview-card"
            key={metric.id}
          >
            <h3>
              {metric.label}
            </h3>

            <p>
              {metric.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OverviewCards;