import { useEffect, useState } from "react";
import API from "../api/axios";


function Dashboard() {
  const [organizations, setOrganizations] = useState([]);
  const [orgName, setOrgName] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const handleLogout = () =>{
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const fetchOrganizations = async() => {
    try{
      setFetching(true);
      const response = await API.get("/super-admin/get-orgs");
      setOrganizations(response.data.organizations);
    }catch(err){
      console.log(err);
      alert("Failed to fetch organization");
    }finally{
      setFetching(false);
    }
  }

  const handleCreateOrganization = async (e) => {
    e.preventDefault();

    if (!orgName.trim()) {
      return alert("Organization name required");
    }

    try {
      setLoading(true);
      await API.post("/super-admin/create-org",
        {name: orgName}
      );
      setOrgName("");
      fetchOrganizations();
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Failed to create organization"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, []);

  return (
    <>
      <nav className="navbar">
        <h1 className="logo">
          FeatureFlag SaaS
        </h1>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      <div className="page-container">
        <div>
          <h1 className="heading">
            Super Admin Dashboard
          </h1>

          <p className="subheading">
            Manage organizations and monitor the SaaS platform.
          </p>
        </div>

        <div className="dashboard-grid">

          {/* create organization */}

          <div className="card">
            <h2>Create Organization</h2>

            <form
              onSubmit={handleCreateOrganization}
              style={{ marginTop: "20px" }}
            >
              <div className="form-group">
                <label className="label">
                  Organization Name
                </label>

                <input
                  className="input"
                  placeholder="Enter organization name"

                  value={orgName}

                  onChange={(e) =>
                    setOrgName(e.target.value)
                  }
                />
              </div>

              <button
                className="btn"
                disabled={loading}
              >
                {
                  loading
                    ? "Creating..."
                    : "Create Organization"
                }
              </button>
            </form>
          </div>

          {/* organizations list */}

          <div className="card">
            <h2>Organizations</h2>

            <div className="table-scroll">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                  </tr>
                </thead>

                <tbody>

                  {
                    fetching ? (
                      <tr>
                        <td>Loading...</td>
                      </tr>
                    ) : organizations.length === 0 ? (
                      <tr>
                        <td>
                          No organizations found
                        </td>
                      </tr>
                    ) : (
                      organizations.map((org) => (
                        <tr key={org._id}>
                          <td>{org.name}</td>
                        </tr>
                      ))
                    )
                  }

                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;