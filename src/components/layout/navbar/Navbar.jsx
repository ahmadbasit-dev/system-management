import "./navbar.css";

import {
  Bell,
  Search,
} from "lucide-react";

const Navbar = () => {
  return (
    <header className="navbar">

      {/* SEARCH */}

      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search members..."
        />

      </div>

      {/* RIGHT */}

      <div className="nav-right">

        {/* NOTIFICATION */}

        <button className="notification-btn">

          <Bell size={20} />

          <span className="notification-count">
            3
          </span>

        </button>

        {/* PROFILE */}

        <div className="profile">

          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="profile"
          />

          <div className="profile-info">
            <h4>Omar</h4>
            <p>Admin</p>
          </div>

        </div>

      </div>

    </header>
  );
};

export default Navbar;