import { NavLink } from "react-router-dom";
export default function HeaderNav() {
  return (
    <header>
      <nav className="menu-navigation">
        <ul>
          <li>
            <NavLink to="/">Main</NavLink>
          </li>
          <li>
            <NavLink to="/todo">Task</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
