import './ServiceSection.css';

function ServiceSection(){
  return <>
<section id="service-section">
      <div className="content">
        <div className="left">
          <p className="our-services">Our Services</p>
          <h2>What we do?</h2>
          <p className="para">
            If you hire a videographer of our team you will get a video
            professional to make a custom video for your business and, once the
            project is over.
          </p>
          <a href="/" className="primary-button"> View all services </a>
        </div>
        <div className="right">
          <div id="card-section">
            <div className="card graphics">
              <img src="assets/images/icons/si-1.png" alt="icon" />
              <h4>Motion Graphics</h4>
              <p>
                Whether you’re halfway through the editing process, or you
                haven’t even started, our post production services can put the
                finishing touches.
              </p>
            </div>
            <div className="card scriptwritting">
              <img src="assets/images/icons/si-2.png" alt="icon" />
              <h4>Scriptwriting and editing</h4>
              <p>
                Whether you’re halfway through the editing process, or you
                haven’t even started, our post production services can put the
                finishing touches.
              </p>
            </div>
            <div className="card distribution">
              <img src="assets/images/icons/si-3.png" alt="icon" />
              <h4>Video DIstribution</h4>
              <p>
                Whether you’re halfway through the editing process, or you
                haven’t even started, our post production services can put the
                finishing touches.
              </p>
            </div>
            <div className="card hosting">
              <img src="assets/images/icons/si-4.png" alt="icon" />
              <h4>Video Hosting</h4>
              <p>
                Whether you’re halfway through the editing process, or you
                haven’t even started, our post production services can put the
                finishing touches.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
}
export default ServiceSection;