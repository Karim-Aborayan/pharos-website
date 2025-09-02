import React from "react";

export const Home = () => {
  return (
    <>
      <div className="courses-item position-relative">
        <img
          src="/img/news/Chinese Language Course Registration July 2025.jpg"
          alt="Chinese Language Course Registration July 2025"
          className="img-fluid"
        />
        <div className="courses-text">
          <h4 className="text-center text-white px-3">
            Chinese Language Course Registration July 2025
          </h4>
          <div className="border-top w-100 mt-3">
            <div className="d-flex justify-content-between p-4">
              <span className="text-white">June 3, 2025</span>
            </div>
          </div>
        </div>
      </div>

      <div className="courses-item position-relative">
        <img
          src="/img/news/Applied Health Sciences’ Job Fair.jpg"
          alt="Applied Health Sciences’ Job Fair"
          className="img-fluid"
        />
        <div className="courses-text">
          <h4 className="text-center text-white px-3">
            Applied Health Sciences’ Job Fair
          </h4>
          <div className="border-top w-100 mt-3">
            <div className="d-flex justify-content-between p-4">
              <span className="text-white">May 22, 2025</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid py-5">
        <div className="container py-5">
          <div
            id="teamCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="team-item">
                  <img
                    src="/img/services/Branding Guidelines.png"
                    alt="Branding Guidelines"
                    className="img-fluid w-100"
                  />
                  <div className="bg-light text-center p-4">
                    <h5 className="mb-3">Branding Guidelines</h5>
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <div className="team-item">
                  <img
                    src="/img/services/Admission.png"
                    alt="Admission"
                    className="img-fluid w-100"
                  />
                  <div className="bg-light text-center p-4">
                    <h5 className="mb-3">Admission</h5>
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <div className="team-item">
                  <img
                    src="/img/services/Systems and Programs.jpeg"
                    alt="Systems and Programs"
                    className="img-fluid w-100"
                  />
                  <div className="bg-light text-center p-4">
                    <h5 className="mb-3">Systems and Programs</h5>
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <div className="team-item">
                  <img
                    src="/img/services/PharosUniversityPUAVirtualTour.png"
                    alt="PUA Virtual Tour"
                    className="img-fluid w-100"
                  />
                  <div className="bg-light text-center p-4">
                    <h5 className="mb-3">
                      Pharos University PUA Virtual Tour
                    </h5>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="carousel-control-prev"
              data-bs-target="#teamCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button
              type="button"
              className="carousel-control-next"
              data-bs-target="#teamCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
