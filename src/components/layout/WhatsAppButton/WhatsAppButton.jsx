
import { FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG } from "../../../data/siteConfig";
import "./WhatsAppButton.scss";

const WhatsAppButton = () => {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;

  return (
    <a
      href={whatsappUrl}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <FaWhatsapp
        className="whatsapp-button__icon"
        aria-hidden="true"
      />
    </a>
  );
};

export default WhatsAppButton;
