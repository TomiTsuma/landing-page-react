import React from 'react';

const Banner = ({ onStartTour }) => {
  return (
    <section className="py-0 overflow-hidden" id="banner" data-bs-theme="light">
      <div className="bg-holder overlay" style={{ backgroundImage: 'url(assets/img/generic/bg-2.jpg)', backgroundPosition: 'center bottom' }}></div>
      {/*/.bg-holder*/}
      <div className="container">
        <div className="row flex-center pt-8 pt-lg-10 pb-lg-9 pb-xl-0">
          <div className="col-md-11 col-lg-8 col-xl-4 pb-7 pb-xl-9 text-center text-xl-start">
            <a className="btn btn-outline-danger mb-4 fs--1 border-2 rounded-pill" href='https://calendly.com/tomitsuma-coreoutline'>
              <span className="me-2" role="img" aria-label="Gift">🎁</span>Request a demo
            </a>
            <h1 className="text-white fw-light">Bring <span className="typed-text fw-bold" data-typed-text='["prediction","forecasting","market research","business intelligence"]'></span><br />to your Company</h1>
            <p className="lead text-white opacity-75">With the power of AI, you can now focus on your company growth as we help you develop the metrics to understand, predict and create towards your goals!</p>
            <button className="btn btn-outline-light border-2 rounded-pill btn-lg mt-4 fs-0 py-2" id="take-tour-button" onClick={onStartTour}>
              Take a tour<span className="fas fa-play ms-2" data-fa-transform="shrink-6 down-1"></span>
            </button>
          </div>
          <div className="col-xl-7 offset-xl-1 align-self-end mt-4 mt-xl-0">
            <a className="img-landing-banner rounded" href="#!" data-bs-toggle="modal" data-bs-target="#exampleModal">
              <img className="img-fluid" src="assets/img/generic/dashboard-alt.png" alt="founded" />
            </a>
          </div>
        </div>
      </div>
      {/* end of .container*/}
    </section>
  );
};

export default Banner;
