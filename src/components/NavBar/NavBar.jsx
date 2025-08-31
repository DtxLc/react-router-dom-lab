import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/mailboxes" className="nav-link">Mailboxes</Link>
      <Link to="/new-mailbox" className="nav-link">New Mailbox</Link>
    </nav>
  );
};

export default NavBar;
