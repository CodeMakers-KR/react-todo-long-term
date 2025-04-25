import { Link } from "react-router-dom";
export default function HeaderNav() {
  return (
    <header>
      <nav className="menu-navigation">
        <ul>
          <li>
            <Link to="/">Main</Link>
          </li>
          <li>
            <Link to="/todo">Task</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
