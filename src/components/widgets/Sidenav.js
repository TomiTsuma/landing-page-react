import React, { useEffect, useState } from 'react';

const Sidenav = () => {
  const [isFluid, setIsFluid] = useState(false);
  const [navbarStyle, setNavbarStyle] = useState('');

  useEffect(() => {
    // Get fluid setting from localStorage
    const fluidSetting = localStorage.getItem('isFluid');
    setIsFluid(fluidSetting ? JSON.parse(fluidSetting) : false);
    // Get navbar style from localStorage
    const styleSetting = localStorage.getItem('navbarStyle');
    setNavbarStyle(styleSetting || '');
  }, []);

  return (
    <nav className={`navbar navbar-light navbar-vertical navbar-expand-xl${navbarStyle && navbarStyle !== 'transparent' ? ` navbar-${navbarStyle}` : ''}`} style={{ display: 'block' }}>
      <div className={isFluid ? 'container-fluid' : 'container'}>
        <div className="d-flex align-items-center">
          <div className="toggle-icon-wrapper">
            <button className="btn navbar-toggler-humburger-icon navbar-vertical-toggle" data-bs-toggle="tooltip" data-bs-placement="left" title="Toggle Navigation">
              <span className="navbar-toggle-icon"><span className="toggle-line"></span></span>
            </button>
          </div>
          <a className="navbar-brand" href="#"><span className="undefined">Core&amp;Outline</span></a>
        </div>
        <div className="collapse navbar-collapse" id="navbarVerticalCollapse">
          <div className="navbar-vertical-content scrollbar">
            <ul className="navbar-nav flex-column mb-3" id="navbarVerticalNav">
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#dashboard" role="button" data-bs-toggle="collapse" aria-expanded="true" aria-controls="dashboard">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-chart-pie"></span></span>
                    <span className="nav-link-text ps-1">Dashboard</span>
                  </div>
                </a>
                <ul className="nav collapse show" id="dashboard">
                  <li className="nav-item"><a className="nav-link active" href="../dashboard/default.html"><div className="d-flex align-items-center"><span className="nav-link-text ps-1">Financials</span></div></a></li>
                  <li className="nav-item"><a className="nav-link" href="../dashboard/saas.html"><div className="d-flex align-items-center"><span className="nav-link-text ps-1">SaaS</span></div></a></li>
                  <li className="nav-item"><a className="nav-link" href="../dashboard/social-media.html"><div className="d-flex align-items-center"><span className="nav-link-text ps-1">Social Media</span></div></a></li>
                  <li className="nav-item"><a className="nav-link" href="../dashboard/customer-analysis.html"><div className="d-flex align-items-center"><span className="nav-link-text ps-1">Customer Analysis</span></div></a></li>
                  <li className="nav-item"><a className="nav-link" href="../dashboard/data-sources.html"><div className="d-flex align-items-center"><span className="nav-link-text ps-1">Data Sources</span></div></a></li>
                </ul>
              </li>
              <li className="nav-item">
                <div className="row navbar-vertical-label-wrapper mt-3 mb-2">
                  <div className="col-auto navbar-vertical-label"></div>
                  <div className="col ps-0">
                    <hr className="mb-0 navbar-vertical-divider" />
                  </div>
                </div>
                <a className="nav-link" href="../dashboard/custom-dashboard.html" role="button">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-chart-line"></span></span>
                    <span className="nav-link-text ps-1">Custom Dashboard</span>
                  </div>
                </a>
              </li>
            </ul>
            <div className="settings mb-3">
              <div className="card shadow-none">
                <div className="card-body alert mb-0" role="alert">
                  <div className="btn-close-falcon-container"><button className="btn btn-link btn-close-falcon p-0" aria-label="Close" data-bs-dismiss="alert"></button></div>
                  <div className="text-center">
                    <img src="../assets/img/icons/spot-illustrations/navbar-vertical.png" alt="" width={80} />
                    <p className="fs--2 mt-2">Loving what you see? <br />Schedule a meeting to get set up on the platform<a href="#">Core&amp;Outline</a></p>
                    <div className="d-grid"><a className="btn btn-sm btn-purchase" href="#" target="_blank">Schedule Now</a></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Sidenav;