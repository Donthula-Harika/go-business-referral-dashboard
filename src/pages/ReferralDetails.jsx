import {useEffect, useState} from "react";
import {useParams, Link} from "react-router-dom";

import {getReferralDetails} from "../services/api";

import formatDate from "../utils/formatDate";
import formatCurrency from "../utils/formatCurrency";

import Navbar from "../components/Navbar";

import "../styles/ReferralDetails.css";

function ReferralDetails() {
  const {id} = useParams();

  const [referral, setReferral] = useState(null);

  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
            const data = await getReferralDetails(id);

            console.log(
            "Referral Details API Response:",
            data
            );

            setReferral(data.data.referrals[0])
      } catch (error) {
        console.log(error);

        setNotFound(true);
      }
    };

    fetchData();
  }, [id]);

  if (notFound) {
    return (
      <div className="details-container">
        <h1>
          Referral not found
        </h1>
      </div>
    );
  }

  if (referral === null) {
    return (
      <div className="details-container">
        <h1>
          Loading...
        </h1>
      </div>
    );
  }

  return (
    <div className="details-page">
      <Navbar />

      <div className="details-card">
        <h1 className="details-title">
        Referral Details
        </h1>

        <h2 className="partner-name">
          {referral.name}
        </h2>

        <div className="detail-item">
          <span>
            Referral ID
          </span>

          <p>
            {referral.id}
          </p>
        </div>

        <div className="detail-item">
          <span>
            Service Name
          </span>

          <p>
            {referral.serviceName}
          </p>
        </div>

        <div className="detail-item">
          <span>
            Date
          </span>

          <p>
  {referral.date
    ? formatDate(referral.date)
    : "N/A"}
</p>
        </div>

        <div className="detail-item">
          <span>
            Profit
          </span>

          <p>
  {referral.profit
    ? formatCurrency(referral.profit)
    : "N/A"}
</p>
        </div>

        <Link
          className="back-link"
          to="/"
        >
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}

export default ReferralDetails;