import { useState } from "react";
import "../App.css";
import userData from "./User";

export default function LoginPage({ onLogin }) {
  const [role, setRole] = useState("student");
  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials({
      ...credentials,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!credentials.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(credentials.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!credentials.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      const user = userData.find(
        (u) => u.email === credentials.email && u.userType === role
      );
      
      if (user) {
        if (user.password === credentials.password) {
          onLogin(user);
        } else {
          setErrors({
            general: "Invalid password"
          });
        }
      } else {
        setErrors({
          general: `No ${role} found with this email address`
        });
      }
      
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="background-layer">
        <div className="background-overlay"></div>
      </div>

      <div className="login-box">
        <div className="login-header">
          <h1>School Portal</h1>
          <p>Welcome back! Please login to your account</p>
        </div>

        <div className="role-switcher">
          <button
            type="button"
            className={`role-btn ${role === "student" ? "active" : ""}`}
            onClick={() => setRole("student")}
          >
            Student
          </button>
          <button
            type="button"
            className={`role-btn ${role === "admin" ? "active" : ""}`}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={credentials.email}
              onChange={handleInputChange}
              className={errors.email ? "error" : ""}
              required
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={credentials.password}
              onChange={handleInputChange}
              className={errors.password ? "error" : ""}
              required
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          {errors.general && <div className="error-message">{errors.general}</div>}

          <button 
            type="submit" 
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="demo-credentials">
          <h3>Demo Credentials:</h3>
          <div className="credential-group">
            <h4>Admin</h4>
            <p>Email: admin@school.com</p>
            <p>Password: Admin@1234</p>
          </div>
          <div className="credential-group">
            <h4>Student</h4>
            <p>Email: sahilmujawar@school.com</p>
            <p>Password: Sahil@1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}