import { useState } from "react";
import "./sidebar.css";
import { Link, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Wallet,
  Menu,
} from "lucide-react";

const Sidebar = () => {
  const [open, setOpen] = useState(true);

  const location = useLocation();

  const links = [
    {
      name: "Dashboard",
      path: "/",
      icon: <LayoutDashboard size={22} />,
    },

    {
      name: "Members",
      path: "/members",
      icon: <Users size={22} />,
    },

    {
      name: "Finance",
      path: "/finance",
      icon: <Wallet size={22} />,
    },
  ];

  return (
    <aside className={open ? "sidebar open" : "sidebar"}>

    <div className="sidebar-container">

      {/* TOP */}

      <div className="sidebar-top">

        <h2 className="logo">
          {open ? "GYM PRO" : "G"}
        </h2>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          <Menu size={24} />
        </button>

      </div>

      {/* LINKS */}

      <nav className="nav-links">

        {links.map((link) => (

          <Link
            key={link.path}
            to={link.path}
            className={
              location.pathname === link.path
                ? "nav-link active"
                : "nav-link"
            }
          >

            {link.icon}

            {open && <span>{link.name}</span>}

          </Link>

        ))}

      </nav>

        </div>
    </aside>
  );
};

export default Sidebar;