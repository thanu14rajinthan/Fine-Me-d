export default function Service3() {
  const services = [
    { icon: "fa-hammer", title: "Carpenter", color: "primary" },
    { icon: "fa-border-all", title: "Tile Works", color: "warning" },
    { icon: "fa-broom", title: "Cleaning", color: "success" },
    { icon: "fa-faucet", title: "Plumbing", color: "info" },
  ];

  return (
    <section id="gallery" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">What We Offer</h2>
        <div className="row g-4 justify-content-center">
          {services.map((item, index) => (
            <div key={index} className="col-lg-3 col-md-6 col-sm-12">
              <div className="card shadow-sm border-0 h-100 text-center p-3 card-hover">
                <div className={`icon-circle bg-${item.color} text-white mx-auto mb-3`}>
                  <i className={`fas ${item.icon} fa-2x`}></i>
                </div>
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{item.title}</h5>
                  <p className="card-text flex-grow-1">
                    Professional, fast, and reliable service for your needs.
                  </p>
                  <div>
                    <a href="#" className="btn btn-outline-success btn-sm me-2">
                      Read More
                    </a>
                    <a href="#" className="btn btn-outline-danger btn-sm">
                      <i className="far fa-heart"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
