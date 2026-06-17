import React, { useState, useEffect } from "react";
import Navbar from '../LandingPage/Navbar';
import Footer from '../LandingPage/Footer';
import ReusableContactSection from "../ContactUS/ReusableComponent";
import {ReactLenis} from "lenis/react" 

export default function Careers() {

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
<h1 className="mbl-main-heading">Apply Now</h1>
      <ReusableContactSection
        leftVerticalText="Apply now"
        rightVerticalText="Careers"
        heading="Build your future with us"
        description={`We are always looking for passionate, creative, and driven people to join our team. If you want to work on meaningful projects and grow in a collaborative environment, we’d love to hear from you.`}
        reasonLabel="Department"
        // reasonOptions={["Design", "Development", "Marketing", "HR", "Operations", "Product", "Project", "Others"]}
        reasonOptions={[
  "Design & Creative",
  "Development & Technology",
  "Marketing & Growth",
  "Human Resources",
  "Operations",
  "Product Management",
  "Project Management",
  "Sales & Business Development",
  "Customer Support",
  "Other"
]}
        showFileUpload={true}
        fileTitle="UPLOAD RESUME"
        fileNote="PDF and JPG only. Max file size: 500KB"
        submitText="APPLY NOW"
        templateId="template_j8r68i5"
      />

      <Footer />
</ReactLenis>


    </section>
)}

</div>

  );
}