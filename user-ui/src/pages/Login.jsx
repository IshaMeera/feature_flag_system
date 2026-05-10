import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await API.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );
      localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

      window.location.href = "/dashboard";
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login failed"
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
          maxWidth: "420px",
        }}
      >
        <h1 className="heading">
          End User Login
        </h1>

        <p className="subheading">
          Check feature availability for your organization.
        </p>

        <form
          onSubmit={handleLogin}
          style={{ marginTop: "30px" }}
        >
          <div className="form-group">
            <label className="label">
              Email
            </label>

            <input
              type="email"
              className="input"
              placeholder="Enter email"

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
              placeholder="Enter password"

              value={password}

              onChange={(e) =>
                setPassword(e.target.value)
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
                ? "Logging in..."
                : "Login"
            }
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;