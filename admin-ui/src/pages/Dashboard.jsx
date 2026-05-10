import { useState, useEffect } from "react";
import API from "../api/axios";

function Dashboard() {

  const [features, setFeatures] = useState([]);
  const [featureKey, setFeatureKey] = useState("");
  const [enabled, setEnabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [creatingUser, setCreatingUser] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");

    window.location.href = "/";
  };
  const user = JSON.parse( localStorage.getItem("user"));
  
  const fetchFeatures = async()=>{
    try{
      setFetching(true);

      const response = await API.get("/features");
      setFeatures(response.data.features);
    }catch(err){
      console.log(err);
      alert("Failed to fetch features");
    }finally{
      setFetching(false);
    }
  }

  const handleCreateFeature = async(e)=>{
    e.preventDefault();

    if(!featureKey.trim()){
      return alert("Feature Key is required");
    }
    try{
      setLoading(true);
      await API.post("/features",{featureKey, enabled});

      setFeatureKey("");
      setEnabled(true);
      fetchFeatures();
    }catch(err){
      console.log(err);
      alert(err.response?.data?.message || "Failed to create feature");
    }finally{
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchFeatures();
  }, []);

  const handleToggleFeature = async(id, currentState) =>{
    try{
      await API.patch(`/features/${id}`,
        {
          enabled: !currentState,
        }
      )
      setFeatures((prev)=> prev.map((feature)=> feature._id === id 
            ? { ... feature, enabled: !currentState} : feature 
          ))
    }catch(err){
      console.log(err);
      alert("Failed to update feature");
    }
  }

  const handleDeleteFeature = async(id)=>{
    try{
      await API.delete(`/features/${id}`);

       setFeatures((prev) => prev.filter((feature) => feature._id !== id));
    }catch(err){
      console.log(err);
      alert("Failed to delete feature");
    }
  }

  const handleCreateUser = async(e) => {
    e.preventDefault();

    if(!userName || !userEmail || !userPassword){
      return alert("Enter all the required fields");
    }

    try{
      setCreatingUser(true);
      await API.post("/users", {name: userName, email: userEmail, password: userPassword});

      setUserName("");
      setUserEmail("");
      setUserPassword("");

      alert("End User created");
    }catch(err){
      console.log(err);
      alert(err.response?.data?.message || "Failed to create user");
    }finally{
      setCreatingUser(false);
    }
  }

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

      <div className="page-container">

        {/* heading */}

        <div>
          <h1 className="heading">
            Organization Dashboard
          </h1>

          <p className="subheading">
            Manage feature flags and end users.
          </p>
        </div>

        {/* main dashboard */}

        <div
          className="dashboard-grid"
          style={{ marginTop: "30px" }}
        >

          {/* create feature */}

          <div
            className="card"
            style={{ minHeight: "420px" }}
          >

            <h2>Create Feature Flag</h2>

            <form
              onSubmit={handleCreateFeature}
              style={{ marginTop: "24px" }}
            >

              <div className="form-group">
                <label className="label">
                  Feature Key
                </label>

                <input
                  className="input"
                  placeholder="beta_checkout"

                  value={featureKey}
                  onChange={(e)=> setFeatureKey(e.target.value)}
                />
              </div>

              {/* toggle */}

              <div
                style={{
                  marginTop: "24px",
                }}
              >

                <p className="label">
                  Enable Feature
                </p>

                <div
                  className={
                    enabled ? "switch active" : "switch"
                  }
                  onClick={()=> setEnabled(!enabled)}
                  style={{
                    marginTop: "12px",
                  }}
                />

              </div>

              <button
                className="btn"
                style={{
                  marginTop: "32px",
                }}
              >
                {
                  loading
                    ? "Creating..."
                    : "Create Feature"
                }
              </button>

            </form>

          </div>

          {/* feature table */}

          <div
            className="card"
            style={{ minHeight: "420px" }}
          >

            <h2>Feature Flags</h2>

            <div className="table-scroll">

              <table className="table">

                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Status</th>
                    <th>Toggle</th>
                    <th>Delete</th>
                  </tr>
                </thead>

                <tbody>

                {
                  fetching ? (
                    <tr>
                      <td>Loading...</td>
                    </tr>
                  ) : features.length === 0 ? (
                    <tr>
                      <td>No features found</td>
                    </tr>
                  ) : (
                    features.map((feature) => (

                      <tr key={feature._id}>

                        <td>
                          {feature.featureKey}
                        </td>

                        <td>
                          <span
                            style={{
                              color: feature.enabled
                                ? "#22c55e"
                                : "#ef4444",
                            }}
                          >
                            {
                              feature.enabled
                                ? "Enabled"
                                : "Disabled"
                            }
                          </span>
                        </td>

                        <td>
                          <div
                            className={
                              feature.enabled
                                ? "switch active"
                                : "switch"
                            }
                            onClick={()=>
                              handleToggleFeature(
                                feature._id,
                                feature.enabled
                              )
                            }
                          />
                        </td>

                        <td>
                          <button 
                            onClick={() =>
                              handleDeleteFeature(
                                feature._id
                              )
                            }
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "#ef4444",
                              cursor: "pointer",
                            }}
                          >
                            Delete
                          </button>
                        </td>

                      </tr>

                    ))
                  )
                }

                </tbody>

              </table>

            </div>

          </div>

        </div>

        {/* create user */}

        <form onSubmit={handleCreateUser}
          className="card"
          style={{
            marginTop: "30px",
          }}
        >

          <h2>Create End User</h2>

          <div
            style={{
              marginTop: "24px",

              display: "grid",

              gridTemplateColumns:
                "repeat(auto-fit, minmax(240px, 1fr))",

              gap: "20px",
            }}
          >

            <div className="form-group">
              <label className="label">
                Name
              </label>

              <input
                className="input"
                placeholder="John Doe"
                value={userName}
                onChange={(e)=> setUserName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="label">
                Email
              </label>

              <input
                className="input"
                placeholder="john@example.com"
                value={userEmail}
                onChange={(e)=> setUserEmail(e.target.value)}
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
                value={userPassword}
                onChange={(e)=> setUserPassword(e.target.value)}
              />
            </div>

          </div>

          <button
            className="btn"
            style={{
              marginTop: "10px",
            }}
          >
            {
              creatingUser
                ? "Creating..."
                : "Create User"
            }
          </button>

        </form>

      </div>
    </>
  );
}

export default Dashboard;