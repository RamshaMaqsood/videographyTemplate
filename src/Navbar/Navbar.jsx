import "./Navbar.css";

function Navbar() {
  return (
    <>
      <nav id="navbar" className="layout-width">
        <div className="logo">
          <img src="/assets/images/logo.png" alt="logo" />
        </div>
        <ul className="links">
          <li>
            <a href="">HOME</a>
          </li>
          <li>
            <a href="">ABOUT</a>
          </li>
          <li>
            <a href="">PORTFOLIO</a>
          </li>
          <li>
            <a href="">SERVICES</a>
          </li>
          <li>
            <a href="">PAGES</a>
          </li>
          <li>
            <a href="">CONTACT</a>
          </li>
        </ul>
        <div className="social-icons">
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-twitter"></i>
          <i className="fab fa-linkedin-in"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-youtube"></i>
        </div>
      </nav>
    </>
  );
}
export default Navbar;
