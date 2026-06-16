// import React, { useState, useEffect } from "react";
// import Navbar from '../LandingPage/Navbar';
// import Footer from '../LandingPage/Footer';
// import "../Styles/ComplainDispute.css"
// import {ReactLenis} from "lenis/react" 
// import { ScrollReveal } from "@/components/ScrollReveal";


// export default function ComplainDispute() {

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
//       <section className='C-D-section' >
// <Navbar/>

// <ReactLenis root>

// <div className= 'C-D-wrapper'>

// <h1 className="p-main-heading">Complaints & Dispute Resolution Policy</h1>

// <h3 className="p-sec-heading">This policy explains how complaints and transaction disputes may be raised and generally handled through SahulatPay.</h3>

// <p className="p-main-para">Effective Date: 26th March 2026</p>
      
      
//       <section className="p-section">
//         <h2 className="sec-heading">1. What this policy covers</h2>
//         <p className="sec-p">
//           A complaint generally means dissatisfaction with SahulatPay, its conduct, support, onboarding, account handling, communication or service quality. A dispute generally means that you challenge a transaction, debit, credit, reversal, payment outcome, card event, load, withdrawal, linked account movement or another transaction-related event on your account. Whether a matter is treated as a complaint or a dispute may depend on the facts and SahulatPay's internal review framework.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading" >2. How to contact SahulatPay</h2>
//           <p className="sec-p">
//           You may raise a complaint or dispute through SahulatPay's available support channels, including the general e-mail address, helpline, website or another channel that SahulatPay may make available from time to time.
//         </p>

//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">3. Information you should provide</h2>
//         <p className="sec-p ">When raising a matter, you should provide enough detail for SahulatPay to identify and review it. This may include your name, registered number or account identifier, transaction reference, date and amount, counterparty details, channel used, screenshots, receipts, bank proof, courier or delivery evidence, explanation of the issue and the outcome you are seeking.</p>
       
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">4. General handling approach</h2>
//         <p className="sec-p">
//           SahulatPay may record the matter, ask follow-up questions, request supporting material, verify account activity, review logs, consult internal teams, liaise with partner institutions, merchants, or other service providers, and seek clarification from you before deciding the matter. Some matters may require additional review, reconciliation, partner input, or legal/compliance checks. SahulatPay aims to handle complaints within timelines consistent with applicable regulatory guidelines and requirements.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">5. Escalation</h2>
//         <p className="sec-p">
//         If your complaint is not resolved through SahulatPay’s internal process, you may have the right to escalate the matter to the relevant regulatory, statutory, or complaint-handling forum, where applicable under law and the relevant regulatory framework.
//         </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">6. Common service complaints</h2>
//         <p className="sec-p">
//        The table below lists common service or access-related complaints that customers may raise. It is illustrative and not exhaustive.<br/>
//        The examples below are illustrative only and apply only to those services, channels or features that SahulatPay makes available from time to time. 
//         </p>

// <table className="p-table" style={{borderCollapse: 'collapse', border: '1px solid #585858', backgroundColor: '#F3EFEB',}}>
//         <thead >
//           <tr>
//             <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB' , border: 'none' ,fontFamily: 'sohne-bold'  }}>Complaint type </th>
//             <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>What it usually means</th>
//             <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>What you may be asked to provide</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td  style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Account access, onboarding or profile issue</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc' ,border: 'none' }}>You face difficulty opening, verifying, updating, or accessing your account or profile.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc' ,border: 'none' }}>Relevant screenshots, device details, submitted documents, and a description of the problem.</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>OTP not received for account verification or service use</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A one-time password or approval code required for account verification or an available service does not arrive or cannot be used.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Screenshot, time of request, masked mobile number or account details used, and any error message received.</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Account access, onboarding or profile issue</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>You face difficulty opening, verifying, updating, or accessing your account or profile.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Relevant screenshots, device details, submitted documents, and a description.</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Any other service complaint</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Any other issue relating to support, communication, service quality, or conduct.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A clear description of the issue and any supporting evidence available.</td>
//           </tr>

//         </tbody>
//       </table>

//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">7. Common transaction disputes</h2>
//         <p className="sec-p">
// The table below lists common transaction disputes and the type of information SahulatPay may request. It is illustrative and may be adapted depending on the service, counterparty, partner or channel involved. <br/>

// The examples below are illustrative only and apply only to those services, channels or features that SahulatPay makes available from time to time.       
// </p>

// <table className="p-table" style={{borderCollapse: 'collapse', border: '1px solid #585858', backgroundColor: '#F3EFEB',}}>
//         <thead >
//           <tr>
//             <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB' , border: 'none' ,fontFamily: 'sohne-bold'  }}>Dispute type </th>
//             <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>What it usually means</th>
//             <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>What you may be asked to provide</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td  style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Multiple charge</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc' ,border: 'none' }}>You were charged more than once for what you believe was a single transaction.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc' ,border: 'none' }}>Transaction references, screenshots, statement or account proof.</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Unrecognized transaction</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A debit or payment appears on your account that you do not recognise or did not authorise.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Transaction details, explanation, device/security details and any fraud indicators noticed.</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Recipient did not receive money</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Your account was debited but the intended recipient did not receive the money.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Transaction reference, recipient details, screenshots or confirmations from both sides.</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Service not received against a payment</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A payment was made but the related goods or services were not received or were not provided as expected.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Merchant details, proof of payment, order or booking details, correspondence and supporting evidence.</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Cash-in failed</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Funds were debited or collected for an available cash-in transaction but did not appear in your SahulatPay account.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Transaction reference, screenshot, amount, date and time, and any acknowledgement or proof available.</td>
//           </tr>
//           <tr>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Any other dispute</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Any other movement that you challenge.</td>
//             <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A clear description of the matter and any supporting material available.</td>
//           </tr>

//         </tbody>
//       </table>

//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">8. Customer responsibilities during review</h2>
//         <p className="sec-p">
// You should raise the matter promptly, preserve evidence, respond to requests for clarification, protect your account and credentials, and avoid duplicative or misleading submissions. Failure to provide material information may affect SahulatPay's ability to review or resolve the case.        </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">9. Possible outcomes</h2>
//         <p className="sec-p">
// Depending on the facts, evidence and applicable rules, a matter may be accepted, rejected, partially accepted, adjusted, corrected, reversed, reimbursed, referred to a partner or merchant, closed for lack of information, or escalated for further internal, legal, compliance or external review.        </p>
//       </section>

//       <section className="p-section">
//         <h2 className="sec-heading">10. Reservation of rights</h2>
//         <p className="sec-p">
// Nothing in this policy limits SahulatPay's rights under the Terms of Use, card or network rules, partner arrangements, applicable law or lawful directions of competent authorities.        </p>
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
import "../Styles/ComplainDispute.css"
import {ReactLenis} from "lenis/react" 

// Reusable reveal component

//Scroll Animation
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

export default function ComplainDispute() {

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
        <section className='C-D-section'>
          <Navbar/>
          <ReactLenis root>
            <div className='C-D-wrapper'>

              <Reveal>
                <h1 className="p-main-heading">Complaints & Dispute Resolution Policy</h1>
              </Reveal>

              <Reveal delay={0.1}>
                <h3 className="p-sec-heading">This policy explains how complaints and transaction disputes may be raised and generally handled through SahulatPay.</h3>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="p-main-para">Effective Date: 26th March 2026</p>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">1. What this policy covers</h2>
                  <p className="sec-p">
                    A complaint generally means dissatisfaction with SahulatPay, its conduct, support, onboarding, account handling, communication or service quality. A dispute generally means that you challenge a transaction, debit, credit, reversal, payment outcome, card event, load, withdrawal, linked account movement or another transaction-related event on your account. Whether a matter is treated as a complaint or a dispute may depend on the facts and SahulatPay's internal review framework.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">2. How to contact SahulatPay</h2>
                  <p className="sec-p">
                    You may raise a complaint or dispute through SahulatPay's available support channels, including the general e-mail address, helpline, website or another channel that SahulatPay may make available from time to time.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">3. Information you should provide</h2>
                  <p className="sec-p">When raising a matter, you should provide enough detail for SahulatPay to identify and review it. This may include your name, registered number or account identifier, transaction reference, date and amount, counterparty details, channel used, screenshots, receipts, bank proof, courier or delivery evidence, explanation of the issue and the outcome you are seeking.</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">4. General handling approach</h2>
                  <p className="sec-p">
                    SahulatPay may record the matter, ask follow-up questions, request supporting material, verify account activity, review logs, consult internal teams, liaise with partner institutions, merchants, or other service providers, and seek clarification from you before deciding the matter. Some matters may require additional review, reconciliation, partner input, or legal/compliance checks. SahulatPay aims to handle complaints within timelines consistent with applicable regulatory guidelines and requirements.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">5. Escalation</h2>
                  <p className="sec-p">
                    If your complaint is not resolved through SahulatPay's internal process, you may have the right to escalate the matter to the relevant regulatory, statutory, or complaint-handling forum, where applicable under law and the relevant regulatory framework.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">6. Common service complaints</h2>
                  <p className="sec-p">
                    The table below lists common service or access-related complaints that customers may raise. It is illustrative and not exhaustive.<br/>
                    The examples below are illustrative only and apply only to those services, channels or features that SahulatPay makes available from time to time.
                  </p>
                  <table className="p-table" style={{borderCollapse: 'collapse', border: '1px solid #585858', backgroundColor: '#F3EFEB'}}>
                    <thead>
                      <tr>
                        <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>Complaint type</th>
                        <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>What it usually means</th>
                        <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>What you may be asked to provide</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Account access, onboarding or profile issue</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>You face difficulty opening, verifying, updating, or accessing your account or profile.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Relevant screenshots, device details, submitted documents, and a description of the problem.</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>OTP not received for account verification or service use</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A one-time password or approval code required for account verification or an available service does not arrive or cannot be used.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Screenshot, time of request, masked mobile number or account details used, and any error message received.</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Account access, onboarding or profile issue</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>You face difficulty opening, verifying, updating, or accessing your account or profile.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Relevant screenshots, device details, submitted documents, and a description.</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Any other service complaint</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Any other issue relating to support, communication, service quality, or conduct.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A clear description of the issue and any supporting evidence available.</td>
                      </tr>
                    </tbody>
                  </table>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">7. Common transaction disputes</h2>
                  <p className="sec-p">
                    The table below lists common transaction disputes and the type of information SahulatPay may request. It is illustrative and may be adapted depending on the service, counterparty, partner or channel involved.<br/>
                    The examples below are illustrative only and apply only to those services, channels or features that SahulatPay makes available from time to time.
                  </p>
                  <table className="p-table" style={{borderCollapse: 'collapse', border: '1px solid #585858', backgroundColor: '#F3EFEB'}}>
                    <thead>
                      <tr>
                        <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>Dispute type</th>
                        <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>What it usually means</th>
                        <th className="t" style={{ padding: '15px 30px', textAlign: 'left', backgroundColor: '#F3EFEB', border: 'none', fontFamily: 'sohne-bold' }}>What you may be asked to provide</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Multiple charge</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>You were charged more than once for what you believe was a single transaction.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Transaction references, screenshots, statement or account proof.</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Unrecognized transaction</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A debit or payment appears on your account that you do not recognise or did not authorise.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Transaction details, explanation, device/security details and any fraud indicators noticed.</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Recipient did not receive money</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Your account was debited but the intended recipient did not receive the money.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Transaction reference, recipient details, screenshots or confirmations from both sides.</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Service not received against a payment</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A payment was made but the related goods or services were not received or were not provided as expected.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Merchant details, proof of payment, order or booking details, correspondence and supporting evidence.</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Cash-in failed</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Funds were debited or collected for an available cash-in transaction but did not appear in your SahulatPay account.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Transaction reference, screenshot, amount, date and time, and any acknowledgement or proof available.</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Any other dispute</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>Any other movement that you challenge.</td>
                        <td style={{ padding: '15px 30px', borderBottom: '1px solid #ccc', border: 'none' }}>A clear description of the matter and any supporting material available.</td>
                      </tr>
                    </tbody>
                  </table>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">8. Customer responsibilities during review</h2>
                  <p className="sec-p">
                    You should raise the matter promptly, preserve evidence, respond to requests for clarification, protect your account and credentials, and avoid duplicative or misleading submissions. Failure to provide material information may affect SahulatPay's ability to review or resolve the case.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">9. Possible outcomes</h2>
                  <p className="sec-p">
                    Depending on the facts, evidence and applicable rules, a matter may be accepted, rejected, partially accepted, adjusted, corrected, reversed, reimbursed, referred to a partner or merchant, closed for lack of information, or escalated for further internal, legal, compliance or external review.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section className="p-section">
                  <h2 className="sec-heading">10. Reservation of rights</h2>
                  <p className="sec-p">
                    Nothing in this policy limits SahulatPay's rights under the Terms of Use, card or network rules, partner arrangements, applicable law or lawful directions of competent authorities.
                  </p>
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