import './Navbar.css'

function Navbar(){
  return <>
 <nav id="navbar" className="layout-width">
        <div className="logo">
          <img src="assets/images/logo.png" alt="" />
        </div>
        <ul className="links">
          <li><a href="">HOME</a></li>
          <li><a href="">ABOUT</a></li>
          <li><a href="">PORTFOLIO</a></li>
          <li><a href="">SERVICES</a></li>
          <li><a href="">PAGES</a></li>
          <li><a href="">CONTACT</a></li>
        </ul>
        <div className="social-icons">
          <i className="fa fa-facebook"></i>
          <i className="fa fa-twitter"></i>
          <i className="fa fa-dribbble"></i>
          <i className="fa fa-instagram"></i>
          <i className="fa fa-youtube-play"></i>
        </div>
      </nav>
  </>
}
export default Navbar