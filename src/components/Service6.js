import React from "react";
import image1 from "../images/1.PNG";
import "./Service6.css";

export default function Service6() {
  return (
    <footer className="footer text-white pt-5">
      {/* Newsletter Section */}
      <div className="newsletter-wrapper d-flex justify-content-center">
        <div className="newsletter-section text-center py-5 px-4">
          <h3 className="fw-bold mb-3 text-white">
            Great Email Newsletters <br /> Just For You
          </h3>
          <div className="d-flex justify-content-center">
            <div className="input-group newsletter-input">
              <input
                type="email"
                className="form-control"
                placeholder="Your Email"
              />
              <button className="btn btn-warning fw-bold">Submit Now</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main py-5">
        <div className="container">
          <div className="row gy-4">
            {/* Column 1 */}
            <div className="col-md-3">
              <h3 className="fw-bold mb-3">
                <span className="text-success">k</span>ean
              </h3>
              <p>
                Pellentesque habitant morbi tristique senectus et netus et
                malesuada fames ac turpis
              </p>
              <div className="social-links mt-3">
                <a href="#" className="text-white me-3">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="text-white me-3">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="text-white me-3">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" className="text-white">
                  <i className="fab fa-pinterest"></i>
                </a>
              </div>
            </div>

            {/* Column 2 */}
            <div className="col-md-3">
              <h5 className="fw-bold mb-3">Our Services</h5>
              <ul className="list-unstyled footer-links">
                <li>Office Cleaning</li>
                <li>House Cleaning</li>
                <li>Kitchen Cleaning</li>
                <li>Washroom Cleaning</li>
                <li>Carpet Cleaning</li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="col-md-3">
              <h5 className="fw-bold mb-3">Quick Links</h5>
              <ul className="list-unstyled footer-links">
                <li>About Us</li>
                <li>Services</li>
                <li>Portfolio</li>
                <li>Expert Team</li>
                <li>FAQ</li>
                <li>Error</li>
                <li>News Blog</li>
                <li>Contact Us</li>
                <li>Testimonial</li>
              </ul>
            </div>

            {/* Column 4 */}
            <div className="col-md-3">
              <h5 className="fw-bold mb-3">Popular Post</h5>
              <div className="d-flex mb-3 align-items-start">
                <img
                  src={image1}
                  alt="Post 1"
                  className="footer-post-img me-3"
                />
                <div>
                  <p className="mb-1 fw-bold text-white">
                    My home cleaned my way.
                  </p>
                  <small className="text-muted">
                    <i className="far fa-calendar-alt me-1"></i>03, Mar 2025
                  </small>
                </div>
              </div>
              <div className="d-flex align-items-start">
                <img
                  src={image1}
                  alt="Post 2"
                  className="footer-post-img me-3"
                />
                <div>
                  <p className="mb-1 fw-bold text-white">
                    Your clean home is our business.
                  </p>
                  <small className="text-muted">
                    <i className="far fa-calendar-alt me-1"></i>01, Mar 2025
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom text-center text-white py-3">
        <div className="container">
          <div className="contact-bar d-flex justify-content-center align-items-center flex-wrap">
            <p className="mb-0 me-4 fw-bold">
              Don’t hesitation Contact With US
            </p>
            <div className="contact-info d-flex align-items-center">
              <div className="me-4">
                <i className="fas fa-phone text-warning me-2"></i>
                <span>+12 586 898 257</span>
              </div>
              <div>
                <i className="fas fa-envelope text-warning me-2"></i>
                <span>kean@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
