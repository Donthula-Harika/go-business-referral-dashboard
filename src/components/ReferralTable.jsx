import {useState} from "react";
import {useNavigate} from "react-router-dom";

import formatDate from "../utils/formatDate";
import formatCurrency from "../utils/formatCurrency";

import "../styles/ReferralTable.css";

function ReferralTable({
  referrals,
  search,
  setSearch,
  sortOrder,
  setSortOrder,
}) {
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  const startIndex = (currentPage - 1) * rowsPerPage;

  const endIndex = startIndex + rowsPerPage;

  const currentReferrals = referrals.slice(
    startIndex,
    endIndex
  );

  const totalPages = Math.ceil(
    referrals.length / rowsPerPage
  );

  const from =
    referrals.length === 0
      ? 0
      : startIndex + 1;

  const to = Math.min(
    endIndex,
    referrals.length
  );

  const navigate = useNavigate();

  return (
    <div className="table-card">
      <h2 className="section-title">
        All referrals
      </h2>

      <div className="table-controls">
        <input
          className="search-input"
          placeholder="Name or service…"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <div className="sort-container">
          <label>
            Sort by date
          </label>

          <select
            value={sortOrder}
            onChange={(e) =>
              setSortOrder(e.target.value)
            }
          >
            <option value="desc">
              Newest first
            </option>

            <option value="asc">
              Oldest first
            </option>
          </select>
        </div>
      </div>

      <table className="referral-table">
        <thead>
          <tr>
            <th>Name</th>

            <th>Service</th>

            <th>Date</th>

            <th>Profit</th>
          </tr>
        </thead>

        <tbody>
          {currentReferrals.map(
            (referral) => (
              <tr
                key={referral.id}
                onClick={() =>
                  navigate(
                    `/referral/${referral.id}`
                  )
                }
              >
                <td>
                  {referral.name}
                </td>

                <td>
                  {referral.serviceName}
                </td>

                <td>
                  {formatDate(
                    referral.date
                  )}
                </td>

                <td>
                  {formatCurrency(
                    referral.profit
                  )}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      <br />

      <button
        className="pagination-btn"
        disabled={currentPage === 1}
        onClick={() =>
          setCurrentPage(
            currentPage - 1
          )
        }
      >
        Previous
      </button>

      {Array.from(
        {length: totalPages},
        (_, index) => (
          <button
            className="page-btn"
            key={index}
            onClick={() =>
              setCurrentPage(
                index + 1
              )
            }
          >
            {index + 1}
          </button>
        )
      )}

      <button
        className="pagination-btn"
        disabled={
          currentPage === totalPages
        }
        onClick={() =>
          setCurrentPage(
            currentPage + 1
          )
        }
      >
        Next
      </button>

      <p className="entries-text">
        Showing {from} – {to} of{" "}
        {referrals.length} entries
      </p>
    </div>
  );
}

export default ReferralTable;