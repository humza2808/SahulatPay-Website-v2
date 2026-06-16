// import React, { useState, useEffect } from "react";
// import Navbar from '../LandingPage/Navbar';
// import Footer from '../LandingPage/Footer';
// import "../Styles/Cookies.css"
// import {ReactLenis} from "lenis/react" 

// export default function Cookies() {

// const [isLoaded, setIsLoaded] = useState(false);

//   useEffect(() => {
//     // Set a 3-second delay for the content to appear
//     const timer = setTimeout(() => {
//       setIsLoaded(true);
//     }, 1000); // 3000ms = 3 seconds

//     // Cleanup the timer on component unmount
//     return () => clearTimeout(timer);
//   }, []);

//   return (

//       <div className={`landing-page ${isLoaded ? "loaded" : ""}`}>
//       <div className={`loading-screen ${isLoaded ? "hide" : ""}`}></div>
  
// {isLoaded && (
//       <section className='Cookies-Section' >
// <Navbar/>

// <ReactLenis root>

// <div className= 'cookies-wrapper'>

// <h1 className="p-main-heading">Privacy Policy</h1>

// <h3 className="p-sec-heading">This Privacy Policy explains how Secure Transact Solutions (Private) Limited, using the SahulatPay brand, may collect, use, retain, disclose and otherwise process personal data in connection with the SahulatPay platform and services.</h3>

// <p className="p-main-para">Effective Date: 26th March 2026</p>
      
      
//       <section className="p-section">
//         <h2 className="sec-heading">1. Purpose and Scope</h2>
//         <p className="sec-p">
//           This Privacy Policy applies to personal data processed in connection with SahulatPay accounts, onboarding, use of the SahulatPay platform, payment and related services, support interactions, complaint and dispute handling, compliance reviews and security controls. It is intended to explain what information may be collected, where it may come from, why it may be used, how it may be shared and what choices may be available to you.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading" >2. Contact Details</h2>
//           <p className="sec-p">
//           For general questions about this Privacy Policy or the handling of personal data, you may contact SahulatPay through the details below.
//         </p>


// <table className="cookies-table" style={{borderCollapse: 'collapse', border: '1px solid #585858', backgroundColor: '#F3EFEB',}}>
//         <thead >
//           <tr>
//             <th style={{ padding: '5px 30px', textAlign: 'left', backgroundColor: '#F3EFEB' , border: 'none' ,fontFamily: 'sohne-bold'  }}>Contact Point</th>
//             <th className="Cookies-t-head" style={{ padding: '25px 0px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>Details</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td  style={{ padding: '0px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Legal entity</td>
//             <td style={{ padding: '10px 0px', borderBottom: '1px solid #ccc' ,border: 'none' }}>Secure Transact Solutions (Private) Limited</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '0px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Brand</td>
//             <td style={{ padding: '10px 0px', borderBottom: '1px solid #ccc', border: 'none' }}>SahulatPay</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '0px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>E-mail</td>
//             <td style={{ padding: '10px 0px', borderBottom: '1px solid #ccc', border: 'none' }}>info@sahulatpay.com</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '0px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Phone</td>
//             <td style={{ padding: '10px 0px', borderBottom: '1px solid #ccc', border: 'none' }}>0340 8324180</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '0px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Address</td>
//             <td style={{ padding: '10px 0px', borderBottom: '1px solid #ccc', border: 'none' }}>
//               32C, 3rd Floor, 13th Street, Bukhari Commercial, D.H.A. Phase 6, Defence Housing Authority, Karachi, 75500, Pakistan
//             </td>
//           </tr>
//           <tr className="tr">
//             <td style={{ padding: '0px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Website</td>
//             <td style={{ padding: '10px 0px', borderBottom: '1px solid #ccc', border: 'none' }}>
//               <a href="https://sahulatpay.pk" target="_blank" rel="noopener noreferrer" style={{ color: '#0066cc', textDecoration: 'none' }}>https://sahulatpay.pk</a>
//             </td>
//           </tr>
//         </tbody>
//       </table>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">3. Information that may be collected</h2>
//         <p className="sec-p ">Depending on how you use SahulatPay, the information processed may include:</p>
//         <ul>
//           <li>account and profile information, such as your name, contact details, address, date of birth, identification details, profile image and verification information;</li>
//           <li>information needed for onboarding, due diligence, source-of-funds checks, fraud review, sanctions screening, risk scoring and legal compliance;</li>
//           <li>transaction and experience information, including amounts, dates, counterparties, merchant details, linked account details, channel used, device details, location-related data where permitted, technical usage data and other information connected with a transaction or requested service;</li>
//           <li>participant information provided by you about another person connected with a transfer, payment, bill, request or other transaction;</li>
//           <li>communications with SahulatPay, including support requests, complaints, dispute submissions, responses to surveys or feedback you provide;</li>
//           <li>information about you received from third parties, such as partner institutions, merchants, service providers, payment processors, authorised agents, government databases or verification 
//             providers, credit or fraud screening sources, and other sources permitted by law.
//           </li>
//         </ul>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">4. Children’s Data / Minors</h2>
//         <p className="sec-p">
//           SahulatPay does not knowingly collect personal data from persons under 18 years of age for account opening or use, unless a minor-specific product is expressly offered in accordance with applicable law. If we become aware that personal data has been collected from a minor without a valid legal basis or required authorization, we may delete or anonymize such data, subject to applicable legal, regulatory, fraud-prevention, and record-retention obligations.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">5. How information may be obtained</h2>
//         <p className="sec-p">
//         SahulatPay may obtain information directly from you, automatically through your use of the platform and services, from your device or browser settings, from linked services or channels you authorise, from merchants or counterparties involved in a transaction, from partner institutions or service providers, and from third-party sources permitted by law.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">6. Why we collect your personal data</h2>
//         <p className="sec-p">
//        SahulatPay may use personal data and related information for purposes including account opening and maintenance, service delivery, authentication, customer support, complaints and disputes, transaction processing, fraud prevention, sanctions screening, risk management, security monitoring, product improvement, analytics, legal and regulatory compliance, service communications, marketing where permitted, and protection of SahulatPay, its users, merchants, partners and the public.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">7. Sharing and Disclosure</h2>
//         <p className="sec-p">
//         SahulatPay may share personal data and related information on a confidential and need-to-know basis with affiliates, partner institutions, payment processors, merchants, agents, service providers, cloud or technology vendors, call centre or support providers, auditors, professional advisers, regulators, competent authorities and other parties where this is necessary for the operation of the platform and services, transaction processing, dispute handling, risk management, fraud prevention, legal compliance, corporate governance or protection of rights. SahulatPay does not sell personal data. Information may also be shared with counterparties, merchants or partners to the extent reasonably necessary to complete, verify, review, reconcile, reverse or investigate a transaction or request.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">8. Device Identifiers, Analytics Tools, and App Permissions</h2>
//         <p className="sec-p">
//          SahulatPay may use device identifiers, SDKs, in-app analytics tools, permissions, and similar technologies to recognise users, remember preferences, secure sessions, operate features, measure performance, reduce fraud, improve usability, support analytics, and help deliver content or communications. Your device may also allow you to control certain permissions relating to camera, microphone, location, storage, or notifications. Restricting permissions may limit some features.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">9. Service Messages and Optional Promotional Communications</h2>
//         <p className="sec-p">
//         SahulatPay may send account, service, security, legal, verification, transaction, support and other operational messages that are necessary for use of the platform or compliance with law. SahulatPay may also send promotional or marketing communications about its own services or related offerings where permitted. Operational notices cannot always be opted out of where they are necessary for the service or required by law, but promotional communications may be disabled through available settings or another opt-out method where offered.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">10. Retention of Records</h2>
//         <p className="sec-p">
//      SahulatPay may retain personal data and related records for the duration of the customer relationship and thereafter for up to ten (10) years, or for any longer period required or permitted by applicable law, regulatory requirements, dispute preservation, audit needs, fraud prevention, recovery efforts, litigation holds or other legitimate operational purposes. If an account is closed, SahulatPay may take steps to restrict or mask certain information while still retaining and accessing data to the extent needed for lawful purposes.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">11. Your Rights and Requests</h2>
//         <p className="sec-p"> 
//         Subject to applicable law, technical feasibility, SahulatPay's operational requirements and the rights of others, you may request access to certain personal data, correction of inaccurate information, updates to profile details, restriction of certain optional permissions or deactivation of certain promotional preferences. SahulatPay may request verification of identity before acting on a request and may decline a request where law, security, fraud controls, legal privilege, third-party rights or other valid grounds prevent full compliance.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">12. Security Measures</h2>
//         <p className="sec-p">
//         SahulatPay maintains administrative, physical and technical safeguards designed to reduce the risk of accidental, unlawful or unauthorised destruction, loss, alteration, access, disclosure or misuse of personal data. These safeguards may include access controls, need-to-know restrictions, encryption or tokenisation where appropriate, monitoring, logging, review processes, vendor controls and physical security measures. SahulatPay uses TLS/SSL or equivalent encryption for data in transit and applies access controls, need-to-know restrictions, monitoring, and tokenisation where appropriate. No security system is perfect, so you also remain responsible for protecting your password, MPIN, device access and account details.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">13. Information for Clearer Transparency</h2>
//         <p className="sec-p">
// If your account is closed, suspended or inactive, SahulatPay may retain and continue to process data to the extent required for compliance, record keeping, risk review, disputes, recoveries, legal proceedings, audit trails, fraud prevention and protection of rights. Transaction history and other service records may remain available only in accordance with system capability, support processes, retention rules and applicable law.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">14. Changes to this Privacy Policy</h2>
//         <p className="sec-p">
//         SahulatPay may amend this Privacy Policy from time to time to reflect changes in law, regulation, technology, operational practices, products, services or risk controls. The updated version may be made available through the SahulatPay platform, website or another approved communication channel, and continued use of the services after the effective date of an updated version may constitute acceptance to the extent permitted by law.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">15. Third Party Services and Analytics Tools</h2>
//         <p className="sec-p">
//      The SahulatPay app may use third-party SDKs or analytics tools for performance monitoring, crash reporting, security, fraud prevention, or usage analytics. Such tools may collect device identifiers, technical diagnostics, and usage information in accordance with their own privacy practices and applicable law.
//         </p>
//       </section>
//     </div>
// <Footer/>
// </ReactLenis>


//     </section>
// )}

// </div>
//   )
// }


import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from '../LandingPage/Navbar';
import Footer from '../LandingPage/Footer';
import "../Styles/Cookies.css"
import {ReactLenis} from "lenis/react" 

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Cookies() {

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`landing-page ${isLoaded ? "loaded" : ""}`}>
      <div className={`loading-screen ${isLoaded ? "hide" : ""}`}></div>

      {isLoaded && (
        <section className='Cookies-Section'>
          <Navbar/>
          <ReactLenis root>
            <div className='cookies-wrapper'>

              <Reveal>
                <h1 className="p-main-heading">Privacy Policy</h1>
              </Reveal>

              <Reveal delay={0.1}>
                <h3 className="p-sec-heading">This Privacy Policy explains how Secure Transact Solutions (Private) Limited, using the SahulatPay brand, may collect, use, retain, disclose and otherwise process personal data in connection with the SahulatPay platform and services.</h3>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="p-main-para">Effective Date: 26th March 2026</p>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">1. Purpose and Scope</h2>
                  <p className="sec-p">This Privacy Policy applies to personal data processed in connection with SahulatPay accounts, onboarding, use of the SahulatPay platform, payment and related services, support interactions, complaint and dispute handling, compliance reviews and security controls. It is intended to explain what information may be collected, where it may come from, why it may be used, how it may be shared and what choices may be available to you.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">2. Contact Details</h2>
                  <p className="sec-p">For general questions about this Privacy Policy or the handling of personal data, you may contact SahulatPay through the details below.</p>
                  <table className="cookies-table" style={{borderCollapse: 'collapse', border: '1px solid #585858', backgroundColor: '#F3EFEB'}}>
                    <thead>
                      <tr>
                        <th style={{ padding: '5px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>Contact Point</th>
                        <th className="Cookies-t-head" style={{ padding: '25px 0px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td style={{ padding: '0px 30px', border: 'none', borderBottom: '1px solid #ccc' }}>Legal entity</td><td style={{ padding: '10px 0px', border: 'none', borderBottom: '1px solid #ccc' }}>Secure Transact Solutions (Private) Limited</td></tr>
                      <tr><td style={{ padding: '0px 30px', border: 'none', borderBottom: '1px solid #ccc' }}>Brand</td><td style={{ padding: '10px 0px', border: 'none', borderBottom: '1px solid #ccc' }}>SahulatPay</td></tr>
                      <tr><td style={{ padding: '0px 30px', border: 'none', borderBottom: '1px solid #ccc' }}>E-mail</td><td style={{ padding: '10px 0px', border: 'none', borderBottom: '1px solid #ccc' }}>info@sahulatpay.com</td></tr>
                      <tr><td style={{ padding: '0px 30px', border: 'none', borderBottom: '1px solid #ccc' }}>Phone</td><td style={{ padding: '10px 0px', border: 'none', borderBottom: '1px solid #ccc' }}>0340 8324180</td></tr>
                      <tr><td style={{ padding: '0px 30px', border: 'none', borderBottom: '1px solid #ccc' }}>Address</td><td style={{ padding: '10px 0px', border: 'none', borderBottom: '1px solid #ccc' }}>32C, 3rd Floor, 13th Street, Bukhari Commercial, D.H.A. Phase 6, Defence Housing Authority, Karachi, 75500, Pakistan</td></tr>
                      <tr><td style={{ padding: '0px 30px', border: 'none', borderBottom: '1px solid #ccc' }}>Website</td><td style={{ padding: '10px 0px', border: 'none', borderBottom: '1px solid #ccc' }}><a href="https://sahulatpay.pk" target="_blank" rel="noopener noreferrer" style={{ color: '#0066cc', textDecoration: 'none' }}>https://sahulatpay.pk</a></td></tr>
                    </tbody>
                  </table>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">3. Information that may be collected</h2>
                  <p className="sec-p">Depending on how you use SahulatPay, the information processed may include:</p>
                  <ul>
                    <li>account and profile information, such as your name, contact details, address, date of birth, identification details, profile image and verification information;</li>
                    <li>information needed for onboarding, due diligence, source-of-funds checks, fraud review, sanctions screening, risk scoring and legal compliance;</li>
                    <li>transaction and experience information, including amounts, dates, counterparties, merchant details, linked account details, channel used, device details, location-related data where permitted, technical usage data and other information connected with a transaction or requested service;</li>
                    <li>participant information provided by you about another person connected with a transfer, payment, bill, request or other transaction;</li>
                    <li>communications with SahulatPay, including support requests, complaints, dispute submissions, responses to surveys or feedback you provide;</li>
                    <li>information about you received from third parties, such as partner institutions, merchants, service providers, payment processors, authorised agents, government databases or verification providers, credit or fraud screening sources, and other sources permitted by law.</li>
                  </ul>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">4. Children's Data / Minors</h2>
                  <p className="sec-p">SahulatPay does not knowingly collect personal data from persons under 18 years of age for account opening or use, unless a minor-specific product is expressly offered in accordance with applicable law. If we become aware that personal data has been collected from a minor without a valid legal basis or required authorization, we may delete or anonymize such data, subject to applicable legal, regulatory, fraud-prevention, and record-retention obligations.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">5. How information may be obtained</h2>
                  <p className="sec-p">SahulatPay may obtain information directly from you, automatically through your use of the platform and services, from your device or browser settings, from linked services or channels you authorise, from merchants or counterparties involved in a transaction, from partner institutions or service providers, and from third-party sources permitted by law.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">6. Why we collect your personal data</h2>
                  <p className="sec-p">SahulatPay may use personal data and related information for purposes including account opening and maintenance, service delivery, authentication, customer support, complaints and disputes, transaction processing, fraud prevention, sanctions screening, risk management, security monitoring, product improvement, analytics, legal and regulatory compliance, service communications, marketing where permitted, and protection of SahulatPay, its users, merchants, partners and the public.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">7. Sharing and Disclosure</h2>
                  <p className="sec-p">SahulatPay may share personal data and related information on a confidential and need-to-know basis with affiliates, partner institutions, payment processors, merchants, agents, service providers, cloud or technology vendors, call centre or support providers, auditors, professional advisers, regulators, competent authorities and other parties where this is necessary for the operation of the platform and services, transaction processing, dispute handling, risk management, fraud prevention, legal compliance, corporate governance or protection of rights. SahulatPay does not sell personal data.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">8. Device Identifiers, Analytics Tools, and App Permissions</h2>
                  <p className="sec-p">SahulatPay may use device identifiers, SDKs, in-app analytics tools, permissions, and similar technologies to recognise users, remember preferences, secure sessions, operate features, measure performance, reduce fraud, improve usability, support analytics, and help deliver content or communications.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">9. Service Messages and Optional Promotional Communications</h2>
                  <p className="sec-p">SahulatPay may send account, service, security, legal, verification, transaction, support and other operational messages that are necessary for use of the platform or compliance with law. SahulatPay may also send promotional or marketing communications about its own services or related offerings where permitted.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">10. Retention of Records</h2>
                  <p className="sec-p">SahulatPay may retain personal data and related records for the duration of the customer relationship and thereafter for up to ten (10) years, or for any longer period required or permitted by applicable law, regulatory requirements, dispute preservation, audit needs, fraud prevention, recovery efforts, litigation holds or other legitimate operational purposes.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">11. Your Rights and Requests</h2>
                  <p className="sec-p">Subject to applicable law, technical feasibility, SahulatPay's operational requirements and the rights of others, you may request access to certain personal data, correction of inaccurate information, updates to profile details, restriction of certain optional permissions or deactivation of certain promotional preferences.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">12. Security Measures</h2>
                  <p className="sec-p">SahulatPay maintains administrative, physical and technical safeguards designed to reduce the risk of accidental, unlawful or unauthorised destruction, loss, alteration, access, disclosure or misuse of personal data.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">13. Information for Clearer Transparency</h2>
                  <p className="sec-p">If your account is closed, suspended or inactive, SahulatPay may retain and continue to process data to the extent required for compliance, record keeping, risk review, disputes, recoveries, legal proceedings, audit trails, fraud prevention and protection of rights.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">14. Changes to this Privacy Policy</h2>
                  <p className="sec-p">SahulatPay may amend this Privacy Policy from time to time to reflect changes in law, regulation, technology, operational practices, products, services or risk controls.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">15. Third Party Services and Analytics Tools</h2>
                  <p className="sec-p">The SahulatPay app may use third-party SDKs or analytics tools for performance monitoring, crash reporting, security, fraud prevention, or usage analytics.</p>
                </section>
              </Reveal>

            </div>
            <Footer/>
          </ReactLenis>
        </section>
      )}
    </div>
  );
}