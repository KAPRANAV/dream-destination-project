const Contact = () => {
  return (
    <div className="contact-section py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 text-dark p-4">
              <h2 className="mb-4 text-primary text-center">📬 Get in Touch</h2>
              <p className="text-center mb-4">
                We'd love to hear from you! Whether you have questions, suggestions, or just want to say hello,
                feel free to reach out.
              </p>
              <ul className="list-unstyled fs-5">
                <li className="mb-3">
                  <i className="bi bi-envelope-fill me-2 text-primary"></i>
                  <strong>Email:</strong> travel@gmail.com
                </li>
                <li className="mb-3">
                  <i className="bi bi-telephone-fill me-2 text-primary"></i>
                  <strong>Phone:</strong> +91 98765 43210
                </li>
                <li className="mb-3">
                  <i className="bi bi-instagram me-2 text-primary"></i>
                  <strong>Instagram:</strong> destinations_abcd
                </li>
              </ul>
              <div className="text-center mt-4">
                <button className="btn btn-outline-primary px-4 py-2">Send a Message</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;