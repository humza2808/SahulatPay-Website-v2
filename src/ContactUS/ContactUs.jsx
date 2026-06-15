// import { useRef, useState } from "react";
import React, { useState, useEffect } from "react";
import Navbar from "../LandingPage/Navbar";
import Footer from "../LandingPage/Footer";
import "../Styles/Reusable.css";
import ReusableContactSection from "./ReusableComponent";
import { ReactLenis } from "lenis/react";

export default function ContactUs() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Set a 3-second delay for the content to appear
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 1000); // 3000ms = 3 seconds

    // Cleanup the timer on component unmount
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`landing-page ${isLoaded ? "loaded" : ""}`}>
      <div className={`loading-screen ${isLoaded ? "hide" : ""}`}></div>

      {isLoaded && (
        <section className="forms-Section">
          <Navbar />

          <ReactLenis root>
            <h1 className="mbl-main-heading">Contact Us</h1>
            <ReusableContactSection
              leftVerticalText="Get in touch"
              rightVerticalText="Contact"
              heading="We’re looking forward to hear from you"
              description={`Every great collaboration starts with a conversation. Whether you’re exploring a partnership, joining our team, or simply reaching out we’re here, ready to listen and respond with purpose. Let’s connect. Interested in joining our team? Apply via the About section.`}
              reasonLabel="Reason for Contact"
              reasonOptions={["General Inquiry", "Support"]}
              showFileUpload={true}
              submitText="SEND"
              templateId="template_sdc3gy6"
            />
            <Footer />
          </ReactLenis>
        </section>
      )}
    </div>
  );
}
