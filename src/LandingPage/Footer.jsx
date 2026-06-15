


import "../Styles/Footer.css";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

const Footer = () => {
  const brandRef = useRef(null);
  const navigate = useNavigate();

  const handleLinkClick = (e, to) => {
    e.preventDefault();

    setTimeout(() => {
      navigate(to);
    }, 800);
  };

  const handleMouseMove = (e) => {
    if (!brandRef.current) return;

    const rect = brandRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;

    const gradient = `radial-gradient(ellipse 600px 1000px at ${x}px, rgba(255,255,255) 20%, transparent 100%)`;

    brandRef.current.style.maskImage = gradient;
    brandRef.current.style.webkitMaskImage = gradient;
  };

  return (
    <div className="footer" onMouseMove={handleMouseMove}>
      {/* -------------------- TOP CONTENT -------------------- */}
      <div className="footer-top">
        <div className="top-left">
          <h2 className="footer-heading">
            Be the Boss of<br/> Your Cash.
          </h2>

          <div>
            <p className="footer-address">
              Sahulatpay Pvt. Ltd.
              <br />
              32-C, Lane 13, Bukhari Commercial,
              <br />
              DHA, Karachi, Pakistan
            </p>

            <p className="footer-phone">+92-21-33540360</p>
          </div>
        </div>

        <div className="top-right">
          <div className="footer-links">
            <div className="footer-section">
              <h4>EXPLORE</h4>

              {/* <ul>
                <li className="test">Home</li>
                <li>About</li>
                <li>Cookies</li>
                <li>Legal Terms</li>
                <li>Contact Us</li>
                <li>Careers</li>
              </ul> */}

  <ul>
    <li><a href="/LandingPage" onClick={(e) => handleLinkClick(e, "/LandingPage")}>Home</a></li>
    <li><a href="/about" onClick={(e) => handleLinkClick(e, "/about")}>About Us</a></li>
    <li><a href="/cookies" onClick={(e) => handleLinkClick(e, "/cookies")}>Cookies</a></li>
    <li><a href="/legal" onClick={(e) => handleLinkClick(e, "/legal")}>Legal Terms</a></li>
    <li><a href="/ContactUs" onClick={(e) => handleLinkClick(e, "/ContactUs")}>Contact Us</a></li>
    <li><a href="/Careers" onClick={(e) => handleLinkClick(e, "/Careers")}>Careers</a></li>
  </ul>


            </div>

            <div className="footer-section">
              <h4>CONNECT</h4>

              {/* <ul>
                <li>Linkedin</li>
                <li>Instagram</li>
                <li>Facebook</li>
              </ul> */}

              <ul>
  <li><a href="https://www.linkedin.com/company/sahulatpay/" target="_blank" rel="noopener noreferrer">Linkedin</a></li>
  <li><a href="https://www.instagram.com/sahulatpay.pk?igsh=ODBoZGV6amxqdm81" target="_blank" rel="noopener noreferrer">Instagram</a></li>
  <li><a href="https://www.facebook.com/share/1ApikbuxwT/" target="_blank" rel="noopener noreferrer">Facebook</a></li>
</ul>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------- BOTTOM CONTENT -------------------- */}
      <div className="footer-bottom">
        <div className="footer-policies">
          <div className="policy-links">
            <a href="/cookies" onClick={(e) => handleLinkClick(e, "/cookies")}>
              COOKIE POLICY
            </a>

            <a href="/legal" onClick={(e) => handleLinkClick(e, "/legal")}>
              TERMS OF USE
            </a>

            <a
              href="/complaindispute"
              onClick={(e) => handleLinkClick(e, "/complaindispute")}
            >
              COMPLAINTS & DISPUTES
            </a>
          </div>

          <p>COPYRIGHT © SAHULATPAY 2026</p>
        </div>

        <h1 ref={brandRef} className="footer-brand">
          SAHULATPAY
        </h1>

      </div>
    </div>
  );
};

export default Footer;