import React from 'react';

const Features = () => {
  return (
    <>
      <section>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8 col-xl-7 col-xxl-6">
              <h1 className="fs-2 fs-sm-4 fs-md-5">Fully-furnished data analytics and prediction platform</h1>
              <p className="leadWe">We provide state of the art techniques to help you get a real view of all the trends in your business and the market. We also provide you with the tools to predict future trends and make the right decisions.</p>
            </div>
          </div>
          <div className="row flex-center mt-8">
            <div className="col-md col-lg-5 col-xl-4 ps-lg-6">
              <img className="img-fluid px-6 px-md-0" src="assets/img/icons/spot-illustrations/21.png" alt="" />
            </div>
            <div className="col-md col-lg-5 col-xl-4 mt-4 mt-md-0">
              <h5 className="text-danger"><span className="far fa-lightbulb me-2"></span>CONNECT</h5>
              <h3>Streamlined Data Processing & Organization</h3>
              <p>Upload files and create data connectors to the AI-powered system for automatic classification, collection, and assessment. The system leverages AI and ML algorithms to intelligently categorize and organize data, making it easier for the company to access and analyze relevant information efficiently. This feature eliminates the need for manual sorting and enhances data management capabilities.</p>
            </div>
          </div>
          <div className="row flex-center mt-7">
            <div className="col-md col-lg-5 col-xl-4 pe-lg-6 order-md-2">
              <img className="img-fluid px-6 px-md-0" src="assets/img/icons/spot-illustrations/49.png" alt="" />
            </div>
            <div className="col-md col-lg-5 col-xl-4 mt-4 mt-md-0">
              <h5 className="text-info"> <span className="far fa-object-ungroup me-2"></span>COLLECT DATA, AUTOMATE TASKS</h5>
              <h3>Enhanced Performance Monitoring & Workflow Optimization</h3>
              <p>Gain valuable insights into client applications through data collection and analysis. The AI and ML algorithms track user behavior, application performance, and other relevant metrics to provide comprehensive analytics. Additionally, the system automates repetitive tasks, freeing up valuable time for employees to focus on more strategic initiatives and improving overall operational efficiency.</p>
            </div>
          </div>
          <div className="row flex-center mt-7">
            <div className="col-md col-lg-5 col-xl-4 ps-lg-6">
              <img className="img-fluid px-6 px-md-0" src="assets/img/icons/spot-illustrations/48.png" alt="" />
            </div>
            <div className="col-md col-lg-5 col-xl-4 mt-4 mt-md-0">
              <h5 className="text-success"><span className="far fa-paper-plane me-2"></span>PREDICTIONS AND ANALYTICS</h5>
              <h3>Comprehensive Insights from Diverse Data Sets</h3>
              <p>Utilize AI and ML techniques to generate predictions and analytics based on a wide range of data sources, including excel sheets, reports, articles, databases, and more. The system extracts relevant information, identifies patterns, and performs sophisticated analysis to deliver actionable insights. These predictive capabilities empower decision-makers to make informed choices, optimize strategies, and stay ahead of the competition.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light text-center">
        <div className="container">
          <div className="row">
            <div className="col">
              <h1 className="fs-2 fs-sm-4 fs-md-5">Here's what's in it for you</h1>
              <p className="lead">Things you will get right out of the box with Core&amp;Outline.</p>
            </div>
          </div>
          <div className="row mt-6">
            <div className="col-lg-4">
              <div className="card card-span h-100">
                <div className="card-span-img"><span className="far fa-chart-bar fs-4 text-info"></span></div>
                <div className="card-body pt-6 pb-4">
                  <h5 className="mb-2">Accurate Predictions for Future Insights</h5>
                  <p>Our advanced Machine Learning models provide companies with accurate predictions that enable them to see into the future of their business.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mt-6 mt-lg-0">
              <div className="card card-span h-100">
                <div className="card-span-img"><span className="far fa-file-alt fs-4 text-success"></span></div>
                <div className="card-body pt-6 pb-4">
                  <h5 className="mb-2">Comprehensive Data Analytics</h5>
                  <p>Our data analytics capabilities go beyond simple reporting and delve into in-depth analysis.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mt-6 mt-lg-0">
              <div className="card card-span h-100">
                <div className="card-span-img"><span className="far fa-calendar-check fs-4 text-danger"></span></div>
                <div className="card-body pt-6 pb-4">
                  <h5 className="mb-2">Decision Making & Strategic Planning</h5>
                  <p>With our solutions, companies can enhance their decision-making processes and strategic planning initiatives.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dark" data-bs-theme="light">
        <div className="bg-holder overlay" style={{ backgroundImage: 'url(assets/img/generic/bg-2.jpg)', backgroundPosition: 'center top' }}></div>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <p className="fs-3 fs-sm-4 text-white">Join our community of 100+ companies and businesses on their mission to build better predictions and understanding your niche.</p>
              <button href="https://calendly.com/tomitsuma-coreoutline" className="btn btn-outline-light border-2 rounded-pill btn-lg mt-4 fs-0 py-2" type="button">
                Start your journey
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
