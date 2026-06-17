import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";
import arrowImg from "../Assets/up-arrow.png";


function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function ReusableContactSection({
  leftVerticalText = "Get in touch",
  rightVerticalText = "Contact",
  heading = "We're looking forward to hear from you",
  description = "",
  reasonLabel = "Reason for Contact",
  reasonOptions = ["General Inquiry", "Support"],
  showFileUpload = true,
  fileTitle = "SUPPORTING DOCUMENT",
  fileNote = "PDF and JPG only. Max file size: 500KB",
  submitText = "SEND",
  templateId = "template_j8r68i5",
}) {
  const formRef = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [fileName, setFileName] = useState("");

  //File Submit
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  // Number field

  const [phone, setPhone] = useState("");
  const handlePhoneChange = (e) => {
    const onlyNumbers = e.target.value.replace(/\D/g, "");
    const limitedNumbers = onlyNumbers.slice(0, 11);

    setPhone(limitedNumbers);
  };

  //Complete data Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_w90r2aq", // EmailJS Service ID
        templateId, // EmailJS Template ID
        formRef.current,
        "lQBCVwcBFVzVYHJ86", // EmailJS Public Key
      )
      .then(() => {
        setStatus("success");
        formRef.current.reset();
        setFileName("");
      })
      .catch((error) => {
        console.log("EmailJS Error:", error);
        setStatus("error");
      });
  };

  return (
    <section className="contact-Section">
      <div className="cta-wrapper">
        {/* LEFT VERTICAL */}
        <div className="cta-vertical-left">
          <h1>{leftVerticalText}</h1>
        </div>

        <div className="cta-main-content">
          {/* LEFT CONTENT */}
          <div className="cta-left-content">
            <div className="content-inner">
              <Reveal><h2>{heading}</h2></Reveal>
              <Reveal><p>{description}</p></Reveal>
            </div>
          </div>

          {/* RIGHT FORM */}
          <Reveal><div className="cta-right-form">
            <form
              className="contact-form"
              ref={formRef}
              onSubmit={handleSubmit}
            >
              {/* EmailJS ke liye name attribute zaroori hai */}
              <input
                type="text"
                name="from_name"
                placeholder="Full name*"
                required
              />
              <input
                type="email"
                name="from_email"
                placeholder="Email Address*"
                required
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                inputMode="numeric"
                value={phone}
                onChange={handlePhoneChange}
                maxLength={11}
              />

              <label className="label-title">{reasonLabel}</label>
              <select name="reason">
                {reasonOptions.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              {/* FIle Upload code */}

              {showFileUpload && (
                <>
                  <div>
                    <p className="label-support">
                      <strong>{fileTitle}</strong>
                    </p>
                    <p className="file-note">{fileNote}</p>
                  </div>

                  <label htmlFor="fileUpload" className="upload-btn">
                    {fileName
                      ? fileName.length > 5
                        ? fileName.substring(0, 5) + "..."
                        : fileName
                      : "Upload file"}
                    <img src={arrowImg} alt="preview" className="arrow-up" />
                  </label>

                  {/* File picker */}
                  <input
                    type="file"
                    id="fileUpload"
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                  />

                  {/* ✅ yeh add karo */}
                  <input type="hidden" name="file_name" value={fileName} />
                </>
              )}

              <textarea name="message" placeholder="Message"></textarea>

              {/* Status messages */}
              {status === "success" && (
                <p style={{ color: "green", fontSize: "14px" }}>
                  Request has been sent.
                </p>
              )}
              {status === "error" && (
                <p style={{ color: "red", fontSize: "14px" }}>
                  Something went wrong. Please try again.
                </p>
              )}

              <button
                type="submit"
                className="send-btn"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : submitText}
              </button>
            </form>
          </div></Reveal>
        </div>

        {/* RIGHT VERTICAL */}
        <div className="cta-vertical-right">
          <h1>{rightVerticalText}</h1>
        </div>
      </div>
    </section>
  );
}
