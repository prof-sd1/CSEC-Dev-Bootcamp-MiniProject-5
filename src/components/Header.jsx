import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { TaskContext } from "../store/taskContext";

const Header = () => {
  const { darkMode, setDarkMode } = useContext(TaskContext);

  return (
    <header>
      <h1>TaskTracker</h1>

      <nav className="nav-tabs">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/stats">
          Stats
        </NavLink>
      </nav>

      <button
        className="toggle-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "Light" : "Dark"}
      </button>
    </header>
  );
};

export default Header;
