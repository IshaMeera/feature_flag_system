import {
  useEffect,
  useState,
} from "react";

import API from "../api/axios";

function Signup() {

  const [organizations, setOrganizations] =
    useState([]);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [organizationId, setOrganizationId] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    fetchOrganizations();

  }, []);

  const fetchOrganizations = async () => {
    try {

      const response = await API.get(
        "/auth/organizations"
      );

      setOrganizations(
        response.data.organizations
      );

    } catch (error) {

      console.log(error);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {

      setLoading(true);

      const response = await API.post(
        "/auth/signup",
        {
          name,
          email,
          password,
          organizationId,
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      window.location.href =
        "/dashboard";

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Signup failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",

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
          maxWidth: "450px",
        }}
      >

        <h1 className="heading">
          Organization Admin Signup
        </h1>

        <p className="subheading">
          Create your organization admin account.
        </p>

        <form
          onSubmit={handleSignup}
          style={{
            marginTop: "30px",
          }}
        >

          <div className="form-group">
            <label className="label">
              Name
            </label>

            <input
              className="input"
              placeholder="John Doe"

              value={name}

              onChange={(e) =>
                setName(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label className="label">
              Email
            </label>

            <input
              type="email"
              className="input"
              placeholder="john@example.com"

              value={email}

              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label className="label">
              Password
            </label>

            <input
              type="password"
              className="input"
              placeholder="••••••••"

              value={password}

              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label className="label">
              Organization
            </label>

            <select
              className="input"

              value={organizationId}

              onChange={(e) =>
                setOrganizationId(
                  e.target.value
                )
              }
            >

              <option value="">
                Select Organization
              </option>

              {
                organizations.map((org) => (
                  <option
                    key={org._id}
                    value={org._id}
                  >
                    {org.name}
                  </option>
                ))
              }

            </select>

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
                ? "Creating..."
                : "Signup"
            }
          </button>

        </form>

        <p
        style={{
            marginTop: "20px",
            textAlign: "center",
            color: "var(--muted)",
        }}
        >
        Already have an account?{" "}

        <a
            href="/login"
            style={{
            color: "#3b82f6",
            textDecoration: "none",
            }}
        >
            Login
        </a>
        </p>

      </div>

    </div>
  );
}

export default Signup;