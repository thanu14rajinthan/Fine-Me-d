import faqImage from '../images/1.PNG';

export default function Service4() {
  const faqs = [
    {
      id: "faq1",
      question: "01. What do you clean before cleaning?",
      answer: "We ensure all areas are properly prepared for efficient and thorough cleaning.",
    },
    {
      id: "faq2",
      question: "02. How much is a cleaner per hour?",
      answer: "Our rates are affordable and depend on the service type and duration.",
    },
    {
      id: "faq3",
      question: "03. Do you pay cleaners before or after?",
      answer: "Payment can be made before or after service completion depending on your plan.",
    },
  ];

  return (
    <section className="faq-section py-5">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <div className="position-relative">
              <img src={faqImage} alt="FAQ" className="img-fluid rounded shadow" />
              <div className="contact-box bg-warning p-4 shadow position-absolute bottom-0 start-50 translate-middle-x text-center rounded">
                <i className="fas fa-phone fa-2x mb-3 text-dark"></i>
                <h6 className="mb-1">Tell Us</h6>
                <h5 className="fw-bold">+12 586 898 257</h5>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <h6 className="text-uppercase text-primary fw-bold">FAQ</h6>
            <h2 className="fw-bold mb-4">Get Clear Solution Answer FAQ.</h2>
            <div className="accordion" id="faqAccordion">
              {faqs.map((faq, index) => (
                <div key={faq.id} className="accordion-item mb-2 border-0 shadow-sm">
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button fw-semibold ${index !== 0 ? 'collapsed' : ''}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#${faq.id}`}
                    >
                      {faq.question}
                    </button>
                  </h2>
                  <div
                    id={faq.id}
                    className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">{faq.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
