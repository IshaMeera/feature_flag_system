import { useState } from "react";

import API from "../api/axios";

function Dashboard() {

  const [featureKey, setFeatureKey] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };
  const user = JSON.parse( localStorage.getItem("user"));

  const handleCheckFeature = async (e) => {
    e.preventDefault();

    if (!featureKey.trim()) {
      return alert("Feature key required");
    }

    try {
      setLoading(true);
      const response = await API.post("/features/check",
        {
          featureKey,
        }
      );
      setResult(response.data.enabled);

    } catch (error) {

      console.log(error);
      alert( error.response?.data?.message || "Failed to check feature" );

    } finally {
      
      setLoading(false);
    }
  };

  return (
    <>
      <nav className="navbar">

        <h1 className="logo">
          FeatureFlag SaaS
        </h1>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >

          <div
            style={{
              color: "var(--muted)",
              fontSize: "14px",
            }}
          >
            Welcome,&nbsp;

            <span
              style={{
                color: "white",
                fontWeight: "600",
              }}
            >
              {user?.name}
            </span>
          </div>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </nav>

      <div
        style={{
          height: "calc(100vh - 210px)",

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          padding: "20px",
        }}
      >

        <div
          className="card"
          style={{
            width: "100%",
            maxWidth: "560px",
          }}
        >

          <h1 className="heading">
            Feature Availability
          </h1>

          <p className="subheading">
            Check whether a feature is enabled
            for your organization.
          </p>

          <form
            onSubmit={handleCheckFeature}
            style={{
              marginTop: "30px",
            }}
          >

            <div className="form-group">

              <label className="label">
                Feature Key
              </label>

              <input
                className="input"
                placeholder="beta_checkout"

                value={featureKey}

                onChange={(e) =>
                  setFeatureKey(
                    e.target.value
                  )
                }
              />

            </div>

            <button
              className="btn"
              disabled={loading}

              style={{
                width: "100%",
                marginTop: "10px",
              }}
            >
              {
                loading
                  ? "Checking..."
                  : "Check Feature"
              }
            </button>

          </form>

          {
            result !== null && (

              <div
                style={{
                  marginTop: "28px",

                  padding: "22px",

                  borderRadius: "16px",

                  background:
                    result
                      ? "rgba(34,197,94,0.08)"
                      : "rgba(239,68,68,0.08)",

                  border:
                    result
                      ? "1px solid rgba(34,197,94,0.25)"
                      : "1px solid rgba(239,68,68,0.25)",
                }}
              >

                <h2
                  style={{
                    color:
                      result
                        ? "#22c55e"
                        : "#ef4444",

                    fontSize: "28px",
                  }}
                >
                  {
                    result
                      ? "✅ Feature Enabled"
                      : "❌ Feature Disabled"
                  }
                </h2>

                <p
                  style={{
                    marginTop: "12px",
                    color: "var(--muted)",
                    lineHeight: 1.7,
                  }}
                >
                  {
                    result
                      ? "This feature is currently active for your organization."
                      : "This feature is currently unavailable for your organization."
                  }
                  <button
                    onClick={() => {
                      setResult(null);
                      setFeatureKey("");
                    }}

                    style={{
                      marginTop: "18px",

                      background: "transparent",

                      border:
                        result
                          ? "1px solid #22c55e"
                          : "1px solid #ef4444",

                      color:
                        result
                          ? "#22c55e"
                          : "#ef4444",

                      padding: "10px 16px",

                      borderRadius: "10px",

                      cursor: "pointer",

                      transition: "0.2s ease",
                    }}
                  >
                    Clear
                  </button>
                </p>

              </div>
            )
          }

        </div>

      </div>
    </>
  );
}

export default Dashboard;