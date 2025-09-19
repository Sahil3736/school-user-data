import { FaHome, FaBars, FaTimes, FaUser, FaSignOutAlt, FaList, FaUserPlus, FaBook } from "react-icons/fa";

const Sidebar = ({ isCollapsed, toggleSidebar, currentUser, onLogout, activeTab, setActiveTab }) => {
  const isAdmin = currentUser.userType === 'admin';

  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!isCollapsed && (
          <h1 className="sidebar-title">School Dashboard</h1>
        )}
        <button
          onClick={toggleSidebar}
          className="sidebar-toggle"
        >
          {isCollapsed ? <FaBars /> : <FaTimes />}
        </button>
      </div>

      <nav className="sidebar-nav">
        <button 
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <FaHome className="nav-icon" />
          <span className="nav-text">Dashboard</span>
        </button>
        
        {isAdmin && (
          <>
            <button 
              className={`nav-item ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => setActiveTab('students')}
            >
              <FaList className="nav-icon" />
              <span className="nav-text">Student List</span>
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'add-student' ? 'active' : ''}`}
              onClick={() => setActiveTab('add-student')}
            >
              <FaUserPlus className="nav-icon" />
              <span className="nav-text">Add Student</span>
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'subjects' ? 'active' : ''}`}
              onClick={() => setActiveTab('subjects')}
            >
              <FaBook className="nav-icon" />
              <span className="nav-text">Manage Subjects</span>
            </button>
          </>
        )}
        
        {!isAdmin && (
          <button 
            className={`nav-item ${activeTab === 'my-courses' ? 'active' : ''}`}
            onClick={() => setActiveTab('my-courses')}
          >
            <FaBook className="nav-icon" />
            <span className="nav-text">My Courses</span>
          </button>
        )}
        
        <button 
          className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <FaUser className="nav-icon" />
          <span className="nav-text">Profile</span>
        </button>
        
        <button className="nav-item" onClick={onLogout}>
          <FaSignOutAlt className="nav-icon" />
          <span className="nav-text">Logout</span>
        </button>
      </nav>
      
      {!isCollapsed && (
        <div className="user-info">
          <div className="user-avatar">
            {currentUser.userName.charAt(0)}
          </div>
          <div className="user-details">
            <h3>{currentUser.userName}</h3>
            <p>{isAdmin ? 'Administrator' : 'Student'}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;