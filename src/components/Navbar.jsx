import { useState } from "react";

const Navbar = () => {
  const [active, setActive] = useState("home");

  const menuItems = ["home", "about", "skills", "experience", "projects", "contact"];

  return (
    <nav className="navbar navbar-expand-lg fixed-top premium-navbar">

      <div className="container">

        {/* Toggle */}
        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse justify-content-center" id="nav">
          <ul className="navbar-nav">

            {menuItems.map((item) => (
              <li className="nav-item mx-3" key={item}>
                <a
                  href={`#${item}`}
                  className={`nav-link nav-pro ${active === item ? "active-pro" : ""}`}
                  onClick={() => setActive(item)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;