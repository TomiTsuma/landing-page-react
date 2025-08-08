import React, { useState } from 'react';

const Navbar = () => {
  const [showUserForm, setShowUserForm] = useState(false);

  // State for Login Form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // State for Company Registration Form
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [industry, setIndustry] = useState('');

  // State for User Registration Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Logging in with:', { loginEmail, loginPassword });
  };

  const handleShowUserForm = () => {
    // Handle company form submission logic here first
    console.log('Company details:', { companyName, contactEmail, industry });
    setShowUserForm(true);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    // Handle user registration logic here
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    console.log('Registering user:', { name, email, password });
  };

  return (
    <>
      <nav className="navbar navbar-standard navbar-expand-lg fixed-top navbar-dark" data-navbar-darken-on-scroll="data-navbar-darken-on-scroll">
        <div className="container">
          <a className="navbar-brand" href="#">
            <span className="text-white dark__text-white">Core&amp;Outline</span>
          </a>
          <button className="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarStandard" aria-controls="navbarStandard" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse scrollbar" id="navbarStandard">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item d-flex align-items-center me-2">
                <div className="nav-link theme-switch-toggle fa-icon-wait p-0">
                  <input className="form-check-input ms-0 theme-switch-toggle-input" id="themeControlToggle" type="checkbox" data-theme-control="theme" value="dark" />
                  <label className="mb-0 theme-switch-toggle-label theme-switch-toggle-light" htmlFor="themeControlToggle" data-bs-toggle="tooltip" data-bs-placement="left" title="Switch to light theme">
                    <span className="fas fa-sun"></span>
                  </label>
                  <label className="mb-0 py-2 theme-switch-toggle-light d-lg-none" htmlFor="themeControlToggle"><span>Switch to light theme</span></label>
                  <label className="mb-0 theme-switch-toggle-label theme-switch-toggle-dark" htmlFor="themeControlToggle" data-bs-toggle="tooltip" data-bs-placement="left" title="Switch to dark theme">
                    <span className="fas fa-moon"></span>
                  </label>
                  <label className="mb-0 py-2 theme-switch-toggle-dark d-lg-none" htmlFor="themeControlToggle"><span>Switch to dark theme</span></label>
                </div>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" id="navbarDropdownLogin" href="#" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Login</a>
                <div className="dropdown-menu dropdown-caret dropdown-menu-end dropdown-menu-card" aria-labelledby="navbarDropdownLogin">
                  <div className="card shadow-none navbar-card-login">
                    <div className="card-body fs--1 p-4 fw-normal">
                      <div className="row text-start justify-content-between align-items-center mb-2">
                        <div className="col-auto">
                          <h5 className="mb-0">Log in</h5>
                        </div>
                        <div className="col-auto">
                          <p className="fs--1 text-600 mb-0">or <a href="#">Create an account</a></p>
                        </div>
                      </div>
                      <form onSubmit={handleLogin}>
                        <div className="mb-3">
                          <input className="form-control" id="login-email" type="email" placeholder="Email address" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
                        </div>
                        <div className="mb-3">
                          <input className="form-control" id="login-password" type="password" placeholder="Password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
                        </div>
                        <div className="row flex-between-center">
                          <div className="col-auto">
                            <div className="form-check mb-0">
                              <input className="form-check-input" type="checkbox" id="modal-checkbox" />
                              <label className="form-check-label mb-0" htmlFor="modal-checkbox">Remember me</label>
                            </div>
                          </div>
                          <div className="col-auto">
                            <a className="fs--1" href="#">Forgot Password?</a>
                          </div>
                        </div>
                        <div className="mb-3">
                          <button className="btn btn-primary d-block w-100 mt-3" id="loginBtn" type="submit" name="submit">Log in</button>
                        </div>
                      </form>
                      <div className="position-relative mt-4">
                        <hr />
                        <div className="divider-content-center">or log in with</div>
                      </div>
                      <div className="row g-2 mt-2">
                        <div className="col-sm-6">
                          <a className="btn btn-outline-google-plus btn-sm d-block w-100" href="#">
                            <span className="fab fa-google-plus-g me-2" data-fa-transform="grow-8"></span> google
                          </a>
                        </div>
                        <div className="col-sm-6">
                          <a className="btn btn-outline-facebook btn-sm d-block w-100" href="#">
                            <span className="fab fa-facebook-square me-2" data-fa-transform="grow-8"></span> facebook
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#!" data-bs-toggle="modal" data-bs-target="#exampleModal">Register</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="modal fade" id="exampleModal" tabIndex="-1" role="dialog" aria-labelledby="modalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-body p-4">
              <div className="row text-start justify-content-between align-items-center mb-2">
                <div className="col-auto">
                  <h5 id="modalLabel">Register</h5>
                </div>
                <div className="col-auto">
                  <p className="fs--1 text-600 mb-0">Have an account? <a href="#">Login</a></p>
                </div>
              </div>
              <form id="userForm" style={{ display: showUserForm ? 'block' : 'none' }} onSubmit={handleRegister}>
                <div className="mb-3">
                  <input className="form-control" type="text" autoComplete="on" id="name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="mb-3">
                  <input className="form-control" type="email" autoComplete="on" id="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="row gx-2">
                  <div className="mb-3 col-sm-6">
                    <input className="form-control" type="password" autoComplete="on" id="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                  <div className="mb-3 col-sm-6">
                    <input className="form-control" type="password" autoComplete="on" id="confirm_password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                  </div>
                </div>
                <p className="fs--1 text-600 mb-0" id="passwords-unmatched"></p>
                <div className="mb-3">
                  <button className="btn btn-primary d-block w-100 mt-3" id="registerUserBtn" type="submit">Register</button>
                </div>
              </form>
              <form id="companyForm" style={{ display: showUserForm ? 'none' : 'block' }} onSubmit={(e) => e.preventDefault()}>
                <div className="mb-3">
                  <input className="form-control" type="text" autoComplete="on" id="company_name" placeholder="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                </div>
                <div className="mb-3">
                  <input className="form-control" type="email" autoComplete="on" id="contact_email" placeholder="Contact Email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
                </div>
                <div className="mb-3">
                  <input className="form-control" type="text" autoComplete="on" id="industry" placeholder="Industry: advertising, agriculture, hospitality etc." value={industry} onChange={(e) => setIndustry(e.target.value)} />
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="modal-register-checkbox" />
                  <label className="form-label" htmlFor="modal-register-checkbox">I accept the <a href="#!">terms </a>and <a href="#!">privacy policy</a></label>
                </div>
                <div className="mb-3">
                  <button className="btn btn-primary d-block w-100 mt-3" id="showUserFormBtn" type="button" onClick={handleShowUserForm}>Next</button>
                </div>
              </form>
              <div className="position-relative mt-4">
                <hr />
                <div className="divider-content-center">or register with</div>
              </div>
              <div className="row g-2 mt-2">
                <div className="col-sm-6">
                  <a className="btn btn-outline-google-plus btn-sm d-block w-100" href="#">
                    <span className="fab fa-google-plus-g me-2" data-fa-transform="grow-8"></span> google
                  </a>
                </div>
                <div className="col-sm-6">
                  <a className="btn btn-outline-facebook btn-sm d-block w-100" href="#">
                    <span className="fab fa-facebook-square me-2" data-fa-transform="grow-8"></span> facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="confirmationModal" tabIndex="-1" aria-labelledby="confirmationModalLabel" aria-hidden="true" data-backdrop="false">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header"></div>
            <div className="modal-body p-4">Please check your email for confirmation.</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
