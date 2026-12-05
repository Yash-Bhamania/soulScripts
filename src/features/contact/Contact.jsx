
import "./Contact.scss";
import ContactForm from "../../components/ContactForm/ContactForm";

const Contact = () => {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <p className="contact-hero__eyebrow">
            LET'S CONNECT
          </p>

          <h1 className="contact-hero__title">
            Contact the Author
          </h1>

          <p className="contact-hero__description">
            Have a question, a thought to share, or an enquiry
            about the books? I'd be happy to hear from you.
          </p>
        </div>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-content__header">
            <h2>Get in Touch</h2>
            <p>Choose your preferred way to connect.</p>
          </div>

          <div className="contact-content__grid">
            <div className="contact-content__info">
              <h3>Let's Start a Conversation</h3>

              <p>
                Whether you have a question about a book,
                want to share your thoughts, or simply wish
                to connect, feel free to reach out.
              </p>

              <div className="contact-content__details">
                <div>
                  <h4>WhatsApp</h4>
                  <p>WhatsApp contact details will be added.</p>
                </div>

                <div>
                  <h4>Email</h4>
                  <p>Email address will be added.</p>
                </div>

                <div>
                  <h4>Social Media</h4>
                  <p>Social media links will be added.</p>
                </div>
              </div>
            </div>

            <div className="contact-content__form-wrapper">
              <h3>Send a Message</h3>
              <p>Use the contact form to share your enquiry.</p>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
