import image1 from '../images/1.PNG';

export default function Service2() {
  return (
    <section
      id="header"
      className="jumbotron text-center text-white d-flex flex-column justify-content-center align-items-center"
      style={{
        backgroundImage: `url(${image1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '70vh',
      }}
    >
      <h1 className="display-3 fw-bold">Our Services</h1>
      <p className="lead">
        Skilled professionals ready to handle your home and office needs.
      </p>
      <div>
        <a href="#" className="btn btn-primary me-2">
          Get Started
        </a>
        <a href="#" className="btn btn-secondary">
          Learn More
        </a>
      </div>
    </section>
  );
}
