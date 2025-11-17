import "./HeroSection.css"
import Navbar from "../Navbar/Navbar";

function HeroSection(){
return <>
<section id="hero-section"
style={{ backgroundImage: `url(/assets/images/hero/hero-1.jpg)` }}
>
      <Navbar/>
      <main id="hero-content" className="layout-width">
        <header id="header">
          <button>Menu <i className="fa fa-bars"></i></button>
        </header>
        <div className="hero-content">
          <h5>For website and video editing</h5>
          <h1>Videographer’s Portfolio</h1>
          <button>SEE MORE ABOUT US</button>
        </div>
        <div className="btns">
          <button>01</button>
          <button>02</button>
          <button>03</button>
        </div>
      </main>
    </section>
</>
}
export default HeroSection;