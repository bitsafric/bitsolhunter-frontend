import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li>
            <NavLink to="/dashboard" end>Home</NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/referral">Referral</NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/payment">Payment</NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
