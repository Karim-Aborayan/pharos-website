import React from "react";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="bg-dark text-white-50 pt-5 pb-3">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4">
              <h5 className="text-white">
                <img
                  src="/img/footer/imgs/footer-icon.png"
                  alt="Pharos University Logo"
                  style={{ height: "40px", marginRight: "10px" }}
                />
                Pharos University
              </h5>
              <p>
                Pharos University illumines minds and shapes bright futures, where
                knowledge meets ambition and dreams find their course. In vibrant
                halls and inspiring spaces, students grow, ideas flourish, and
                friendships endure.
              </p>
            </div>

            <div className="col-md-3 mb-4">
              <h5 className="text-white">Get In Touch</h5>
              <p>
                <i className="fa fa-map-marker-alt me-2"></i> Canal El Mahmoudia
                Street, beside Green Plaza Complex.
              </p>
              <p>
                <i className="fa fa-phone-alt me-2"></i> +(203) 3877700
              </p>
              <p>
                <i className="fa fa-envelope me-2"></i> info@pua.edu.eg
              </p>
              <div className="d-flex gap-3 mt-3">
                <a
                  href="https://www.facebook.com/pua.edu.eg"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="https://www.linkedin.com/school/puaedueg/posts/?feedView=all"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a
                  href="https://www.instagram.com/pua.edu.eg/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white"
                >
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <h5 className="text-white">Resources</h5>
              <ul className="list-unstyled">
                <li>
                  <a href="#" className="text-white-50">
                    Media Gallery
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    Useful Links
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    Brochure
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white-50">
                    Academic Calendar
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <hr className="border-secondary" />

          <div className="text-center small">
            © {year} Pharos University. All Rights Reserved.
          </div>
        </div>
      </footer>
    </>
  );
};
