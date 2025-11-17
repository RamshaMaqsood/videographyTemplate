import './TeamSection.css'

function TeamSection(){
  return <>
   <section id="team-section"
   style={{ backgroundImage: `url(/assets/images/team-bg.jpg)` }}>
      <div className="staircase-container">
        <div className="label-top">
          <p>Nice to meet</p>
          <h2><span>Our</span> team</h2>
        </div>
        <div className="image-row">
          <img src="assets/images/team/team-1.jpg" className="img img1" />
          <img src="assets/images/team/team-2.jpg" className="img img2" />
          <img src="assets/images/team/team-3.jpg" className="img img3" />
          <img src="assets/images/team/team-4.jpg" className="img img4" />
        </div>
        <div className="label-bottom">
          <a href="/" className="primary-button">Meet our team</a>
        </div>
      </div>
    </section>
  </>
}
 export default TeamSection;