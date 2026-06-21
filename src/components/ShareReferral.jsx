import "../styles/ShareReferral.css";

function ShareReferral({referral}) {

  const copyText = text => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="share-card">

      <h2 className="section-title">
        Refer friends and earn more
      </h2>

      <div className="share-field">

        <label>
          Your Referral Link
        </label>

        <div className="input-group">

          <input
            value={referral.link}
            readOnly
          />

          <button
            className="copy-btn"
            onClick={() => copyText(referral.link)}
          >
            Copy
          </button>

        </div>

      </div>

      <div className="share-field">

        <label>
          Your Referral Code
        </label>

        <div className="input-group">

          <input
            value={referral.code}
            readOnly
          />

          <button
            className="copy-btn"
            onClick={() => copyText(referral.code)}
          >
            Copy
          </button>

        </div>

      </div>

    </div>
  );
}

export default ShareReferral;