import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Signup from "./pages/Signup";

function App(){
  const token = localStorage.getItem("token");

  return(
    <BrowserRouter>
    <Routes>
      <Route 
        path="/"
        element={
          token ? (
          <Navigate to="/dashboard" />
          ) : ( <Navigate to="/login" /> )
        }
      />
      <Route 
        path="/login"
        element={
          token ? <Navigate to="/dashboard" />
                : <Login />
        }
      />
      <Route
          path="/signup"
          element={
            token
              ? (
                <Navigate to="/dashboard" />
              )
              : (
                <Signup />
              )
          }
        />
      <Route
        path="/dashboard"
        element={
          token ? <Dashboard />
                : <Navigate to="/login" />
        }
      />
    </Routes>
    </BrowserRouter>
  )
}

export default App;