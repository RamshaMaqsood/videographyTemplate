import './BlogSection.css';

function BlogSection(){
  return <>
  <section id="blog-section">
      <div className="upper-container">
      <p>our blog</p>
      <h2>blo<span>g up</span>date</h2>
      </div>
      <div className="lower-container">
        <div className="card">
          <h4>What makes user want to share a video on social media?</h4>
          <span>Jan 03 2022 | 05 comments</span>
          <p>We recently launched a new website for a vital client and wanted to share some features we were able.</p>
          <a href="/">Read more</a>
        </div>
        <div className="card">
          <h4>What makes user want to share a video on social media?</h4>
          <span>Jan 03 2022 | 05 comments</span>
          <p>We recently launched a new website for a vital client and wanted to share some features we were able.</p>
          <a href="/">Read more</a>
          </div>
        <div className="card">
          <h4>What makes user want to share a video on social media?</h4>
          <span>Jan 03 2022 | 05 comments</span>
          <p>We recently launched a new website for a vital client and wanted to share some features we were able.</p>
          <a href="/">Read more</a>
          </div>
      </div>
    </section>
  </>
}
export default BlogSection;