import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">Todo App</span>
      </div>
      <div className="navbar-links">
        <a href="/todos" className="navbar-link">Todos</a>
        <a href="/profile" className="navbar-link">Profile</a>
      </div>
      <div className="navbar-user">
        {user && (
          <span className="navbar-username">
            {user.firstName} {user.lastName}
          </span>
        )}
        <button className="btn btn-outline" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
