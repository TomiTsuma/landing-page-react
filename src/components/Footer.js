import React from 'react';

const Footer = () => {
  return (
    <section className="bg-dark pt-8 pb-4" data-bs-theme="light">
      <div className="container">
        <div className="position-absolute btn-back-to-top bg-dark">
          <a className="text-600" href="#banner" data-bs-offset-top="0">
            <span className="fas fa-chevron-up" data-fa-transform="rotate-45"></span>
          </a>
        </div>
        <div className="row">
          <div className="col-lg-4">
            <h5 className="text-uppercase text-white opacity-85 mb-3">Our Mission</h5>
            <p className="text-600">At Core & Outline, our mission is to empower businesses with state-of-the-art data visualizations and accurate predictions through our cutting-edge Machine Learning models. We are dedicated to helping our clients gain a real view of all the trends in company and industry data, enabling them to make informed decisions that drive success and propel their businesses into the future.</p>
            <div className="icon-group mt-4">
              <a className="icon-item bg-white text-linkedin" href="https://www.linkedin.com/company/core-outline">
                <span className="fab fa-linkedin-in"></span>
              </a>
            </div>
          </div>
          <div className="col-lg-2 col-md-3">
            <h5 className="text-uppercase text-white opacity-85 mb-3">Company</h5>
            <ul className="list-unstyled">
              <li className="mb-1"><a className="link-600" href="#!">About</a></li>
              <li className="mb-1"><a className="link-600" href="#!">Contact</a></li>
              <li className="mb-1"><a className="link-600" href="#!">Careers</a></li>
              <li className="mb-1"><a className="link-600" href="#!">Blog</a></li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-3">
            <h5 className="text-uppercase text-white opacity-85 mb-3">Product</h5>
            <ul className="list-unstyled">
              <li className="mb-1"><a className="link-600" href="#!">Features</a></li>
              <li className="mb-1"><a className="link-600" href="#!">Pricing</a></li>
              <li className="mb-1"><a className="link-600" href="#!">Documentation</a></li>
              <li className="mb-1"><a className="link-600" href="#!">Tour</a></li>
              <li className="mb-1"><a className="link-600" href="#!">Changelog</a></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-6">
            <h5 className="text-uppercase text-white opacity-85 mb-3">From the blog</h5>
            <ul className="list-unstyled">
              <li>
                <h6 className="fs-0 mb-0"><a className="link-600" href="#!">Making the most of your first year.</a></h6>
                <p className="text-600 mb-2">24 May 2024</p>
              </li>
              <li>
                <h6 className="fs-0 mb-0"><a className="link-600" href="#!">How to create a learning culture.</a></h6>
                <p className="text-600 mb-2">16 April 2024</p>
              </li>
              <li>
                <h6 className="fs-0 mb-0"><a className="link-600" href="#!">What is the cost of not training your team?</a></h6>
                <p className="text-600 mb-0">09 March 2024</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
