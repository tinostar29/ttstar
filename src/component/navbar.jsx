import "./navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">⚡ TTbroSTAR</div>

      <ul className="nav-links">
        <li><a href="#videos">Videos</a></li>
        <li><a href="https://www.youtube.com/@TTbroSTAR" target="_blank" rel="noreferrer">YouTube</a></li>

        {/* Instagram */}
        <li>
          <a
            href="https://www.instagram.com/YOUR_INSTAGRAM_ID"
            target="_blank"
            rel="noreferrer"
            className="insta"
          >
            Instagram
          </a>
        </li>

        <li>
          <a
            href="https://www.youtube.com/@TTbroSTAR"
            target="_blank"
            rel="noreferrer"
            className="subscribe"
          >
            Subscribe
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
