import "../styles/ServiceSummary.css";

function ServiceSummary({serviceSummary}) {
  return (
    <div className="service-card">

      <h2 className="section-title">
        Service Summary
      </h2>

      <div className="service-details">

        <div className="service-item">
          <span>Service</span>

          <p>
            {serviceSummary.service}
          </p>
        </div>

        <div className="service-item">
          <span>Your Referrals</span>

          <p>
            {serviceSummary.yourReferrals}
          </p>
        </div>

        <div className="service-item">
          <span>Active Referrals</span>

          <p>
            {serviceSummary.activeReferrals}
          </p>
        </div>

        <div className="service-item">
          <span>Total Ref. Earnings</span>

          <p>
            {serviceSummary.totalRefEarnings}
          </p>
        </div>

      </div>

    </div>
  );
}

export default ServiceSummary;