import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import AdminDashboard from "./Component/AdminDashboard";
import StudentDashboard from "./Component/StudentDashboard";
import Sidebar from "./Dashbord/Sidebar";
import Header from "./Dashbord/Header";
import LoginPage from "./User/UserLogin";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // If no user logged in → show login page
  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="app flex">
        {/* Sidebar */}
        <Sidebar
          isCollapsed={sidebarCollapsed}
          toggleSidebar={toggleSidebar}
          currentUser={currentUser}
          onLogout={handleLogout}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Main Content */}
        <div className={`main-content flex-1 ${sidebarCollapsed ? "collapsed" : ""}`}>
          <Header
            title={currentUser.userType === "admin" ? "Admin Dashboard" : "Student Dashboard"}
          />

          <div className="content-area p-4">
            <Routes>
              {/* Default route based on user type */}
              <Route
                path="/"
                element={
                  currentUser.userType === "admin" ? (
                    <AdminDashboard user={currentUser} activeTab={activeTab} />
                  ) : (
                    <StudentDashboard user={currentUser} activeTab={activeTab} />
                  )
                }
              />

              {/* Student route */}
              <Route
                path="/studentdashboard"
                element={
                  currentUser.userType === "student" ? (
                    <StudentDashboard user={currentUser} activeTab={activeTab} />
                  ) : (
                    <Navigate to="/" />
                  )
                }
              />

              {/* Admin route */}
              <Route
                path="/admindashboard"
                element={
                  currentUser.userType === "admin" ? (
                    <AdminDashboard user={currentUser} activeTab={activeTab} />
                  ) : (
                    <Navigate to="/" />
                  )
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;