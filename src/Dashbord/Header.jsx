import { FaBell, FaUserCircle } from "react-icons/fa";

function Header({ title }) {
  return (
    <div className="header flex items-center justify-between p-4 bg-gray-100 shadow">
      <h2 className="text-xl font-semibold">{title}</h2>

      <div className="header-actions flex items-center gap-4">
        <button className="relative notification-btn">
          <FaBell className="text-xl" />
          <span className="notification-badge absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            3
          </span>
        </button>

        <button className="user-menu flex items-center">
          <FaUserCircle className="text-2xl text-gray-600" />
        </button>
      </div>
    </div>
  );
}

export default Header;
