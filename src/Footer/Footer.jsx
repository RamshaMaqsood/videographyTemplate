import './Footer.css';

function Footer(){
  return <>
  <section id="footer-section">
      <footer className="footer">
        <div className="footer-top">
          <div className="logo">
            <img src="assets/logo.png" alt="" />
          </div>
          <div className="icons">
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-twitter"></i>
          <i className="fab fa-linkedin-in"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-youtube"></i>
        </div>
          </div>
        <div className="footer-option">
          <div className="part part-1">
            <h5>About us</h5>
            <p>Formed in 2006 by Matt Hobbs and Cael Jones, Videoprah is an award-winning, full-service production company specializing.</p>
            <a href="/">Read more</a>
          </div>
          <div className="part part-2">
            <h5>Who we are</h5>
            <ul>
              <li>Team</li>
              <li>Carrers</li>
              <li>Contact us</li>
              <li>Locations</li>
            </ul>
          </div>
          <div className="part part-3">
             <h5>Our work</h5>
            <ul>
              <li>Features</li>
              <li>Latest</li>
              <li>Browse Archieve</li>
              <li>Video for web</li>
            </ul>
          </div>
          <div className="part part-4">
            <h5>Newsletter</h5>
            <p>Videoprah is an award-winning, full-service production company specializing.</p>
            <form action="#">
              <input type="text" placeholder="Email"/>
              <button type="submit">
                <i className="fa fa-send"></i>
              </button>
            </form>
          </div>
        </div>
        <div className="footer-copyright">
          <p>Copyright @ 2025 all right reserved | This template is made with
            <i className="fa fa-heart-o"></i>
            by 
            <a href="/">Colorlib</a>
          </p>
        </div>
      </footer>
    </section>
  </>
}
export default Footer;