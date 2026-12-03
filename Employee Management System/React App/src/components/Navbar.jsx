import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">Employee Management System</div>
      <nav className="navbar-links">
        <NavLink to="/" end>
          Employees
        </NavLink>
        <NavLink to="/add">
          Add Employee
        </NavLink>
      </nav>
    </header>
  );
}