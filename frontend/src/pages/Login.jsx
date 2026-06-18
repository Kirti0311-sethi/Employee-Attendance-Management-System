import { useState, useEffect } from "react";
import API from "../services/api";
import "./Login.css";

import drdoLogo from "../assets/drdo-logo.png";

function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [currentTime, setCurrentTime] =
    useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data)
      );

      if (res.data.role === "admin") {
        setPage("dashboard");
      } else {
        setPage("employee");
      }

    } catch (error) {
  console.log(error);

  alert(
    error.response?.data?.message ||
    error.message
  );
}
  };

  return (
    <div className="login-container">

      <div className="header-section">

        <img
          src={drdoLogo}
          alt="DRDO Logo"
          className="logo"
        />

        <h1 className="org-name">
          Employee Attendance Management System
        </h1>

        <div className="live-time">

          <div>
            {currentTime.toLocaleDateString(
              "en-IN",
              {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              }
            )}
          </div>

          <div>
            {currentTime.toLocaleTimeString(
              "en-IN"
            )}
          </div>

        </div>

        

        <p className="subtitle">
          Secure Portal for Admin and Employees
        </p>

      </div>

      <div className="login-card">

        <h2>
          Admin & Employee Login
        </h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>

      <div className="footer-text">
        Developed During DRDO Internship
      </div>

    </div>
  );
}

export default Login;