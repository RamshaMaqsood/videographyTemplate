import './CounterSection.css';

function CounterSection(){
 return <>
  <section id="counter-section">
      <div className="diamond-row">
        <div className="card card1">
          <div className="card-content">
            <img src="assets/images/icons/ci-1.png" alt="icon" />
            <h2 className="counter-number">230</h2>
            <p>Project completed</p>
          </div>
        </div>
        <div className="card card2">
          <div className="card-content">
            <img src="assets/images/icons/ci-2.png" alt="icon" />
            <h2 className="counter-number">1068</h2>
            <p>Happy Client</p>
          </div>
        </div>
        <div className="card card3">
          <div className="card-content">
            <img src="assets/images/icons/ci-3.png" alt="icon" />
            <h2 className="counter-number">230</h2>
            <p>Perspective Client</p>
          </div>
        </div>
        <div className="card card4">
          <div className="card-content">
            <img src="assets/images/icons/ci-4.png" alt="icon" />
            <h2 className="counter-number">230</h2>
            <p>Project completed</p>
          </div>
        </div>
      </div>
    </section></>
}

export default CounterSection;