import {useEffect, useState} from "react";
import {getDashboardData} from "../services/api";

import OverviewCards from "../components/OverviewCards";
import ServiceSummary from "../components/ServiceSummary";
import ShareReferral from "../components/ShareReferral";
import ReferralTable from "../components/ReferralTable";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/Dashboard.css";

function Dashboard() {

  const [dashboardData, setDashboardData] = useState(null);

  const [search, setSearch] = useState("");

  const [sortOrder, setSortOrder] = useState("desc");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {

    const fetchData = async () => {

      try {

        const data = await getDashboardData(
          search,
          sortOrder
        );

        console.log(data);

        setDashboardData(data);

      } catch (error) {

        console.log(error);
        setErrorMsg("Failed to fetch referrals");

      }

    };

    fetchData();

  }, [search, sortOrder]);

  if (errorMsg !== "") {
    return (
        <div role="alert">
        {errorMsg}
        </div>
    );
    }

    if (dashboardData === null) {
    return (
        <div className="dashboard-container">
        <h1>Loading...</h1>
        </div>
    );
    }

    return (
    <div className="dashboard-container">
        <Navbar />

        <div className="dashboard-header">
        <h1 className="dashboard-title">
            Referral Dashboard
        </h1>

        <p className="dashboard-subtitle">
            Track your referrals, earnings, and partner activity in one place.
        </p>
        </div>

        <div className="dashboard-section">
        <OverviewCards
            metrics={dashboardData.data.metrics}
        />
        </div>

        <div className="dashboard-section">
        <ServiceSummary
            serviceSummary={dashboardData.data.serviceSummary}
        />
        </div>

        <div className="dashboard-section">
        <ShareReferral
            referral={dashboardData.data.referral}
        />
        </div>

        <div className="dashboard-section">
        <ReferralTable
            referrals={dashboardData.data.referrals}
            search={search}
            setSearch={setSearch}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
        />
        </div>

        <Footer />
    </div>
    );
}

export default Dashboard;

