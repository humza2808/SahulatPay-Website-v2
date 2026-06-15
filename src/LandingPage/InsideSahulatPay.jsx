// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import "../Styles/InsideSahulatPay.css";

// export default function InsideSahulatPay() {

//   const [bgColor, setBgColor] = useState("#F3EFEB");

//   return (
//     <motion.div
//       className="inside-section"
//       style={{ backgroundColor: bgColor }}
//     >

//       {/* Top Section */}
//       <div className="inside-top">
//         <div className="inside-heading">
//           <h1>
//             Money in Check, Life in Check
//           </h1>
//         </div>

//         <div className="inside-intro">
//           <p>
//           Worried about your cash going MIA or losing track of spending? SahulatPay lets you budget, pay bills, and transfer instantly all securely with 2-Step Verification. Stay managed and keep your ducks in a row. 

//           </p>
//           <button>EXPLORE MONEY INSIGHTS</button>
//         </div>
//       </div>

//       {/* Bottom Section */}
//       <div className="inside-cards">

//         {/* CARD 1 */}
//         <div
//           className="card"
//           onMouseEnter={() => setBgColor("#a09f9f")}
//           onMouseLeave={() => setBgColor("#F3EFEB")}
//         >
//           <div className="circle peach"></div>
//           <div className="card-content">
//             <span className="card-tag">
//               SAVING MONEY DOESN’T HAVE TO FEEL LIKE A SACRIFICE.
//             </span>
//             <h3>
//               The hardest part of saving isn’t the amount, it’s remembering
//               to do it consistently.
//             </h3>
//             <p>
// That’s where small habits make a big difference.
// By setting aside tiny amounts during everyday spending, saving becomes part of your routine rather than a separate task. You don’t need to change how you spend, you simply become more aware of it over time.
//             </p>
//           </div>
//         </div>

//         {/* CARD 2 */}
//         <div
//           className="card"
//           onMouseEnter={() => setBgColor("#a09f9f")}
//           onMouseLeave={() => setBgColor("#F3EFEB")}
//         >
//           <div className="circle purple"></div>
//           <div className="card-content">
//             <span className="card-tag">
//               KAMETI, REIMAGINED FOR THE DIGITAL AGE
//             </span>
//             <h3>
//               How group savings work inside SahulatPay —
//               transparently and securely.
//             </h3>
//             <p>
//             Kameti has always been about trust, community, and shared goals. Families, friends, and colleagues have used it for decades to save together, month by month. But as lives become busier, keeping track of turns, contributions, and reminders can get complicated.
//             </p>
//           </div>
//         </div>

//         {/* CARD 3 */}
//         <div
//           className="card"
//           onMouseEnter={() => setBgColor("#a09f9f")}
//           onMouseLeave={() => setBgColor("#F3EFEB")}
//         >
//           <div className="circle blue"></div>
//           <div className="card-content">
//             <span className="card-tag">
//               BUILDING BETTER MONEY HABITS, ONE DECISION AT A TIME
//             </span>
//             <h3>
//               Good money habits aren’t about perfection,
//               they’re about awareness.
//             </h3>
//             <p>
//             When people can see where their money goes, they naturally start making better decisions, Small insights can lead to better choices, whether it’s setting a goal, tracking expenses, or simply understanding your monthly flow.
//             </p>
//           </div>
//         </div>

//       </div>

//     </motion.div>
//   );
// }


import React, { useState } from "react";
import "../Styles/InsideSahulatPay.css";

export default function InsideSahulatPay() {
  const [bgColor, setBgColor] = useState("#F3EFEB");

  return (
    <div
      className="inside-section"
      style={{ backgroundColor: bgColor }}
    >
      {/* Top Section */}
      <div className="inside-top">
        <div className="inside-heading">
          <h1>Money in Check, Life in Check</h1>
        </div>

        <div className="inside-intro">
          <p>
            Worried about your cash going MIA or losing track of spending?
            SahulatPay lets you budget, pay bills, and transfer instantly all
            securely with 2-Step Verification. Stay managed and keep your ducks
            in a row.
          </p>

          <button>EXPLORE MONEY INSIGHTS</button>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="inside-cards">
        {/* CARD 1 */}
        <div
          className="card"
          onMouseEnter={() => setBgColor("#a09f9f")}
          onMouseLeave={() => setBgColor("#F3EFEB")}
        >
          <div className="circle peach"></div>

          <div className="card-content">
            <span className="card-tag">
              SAVING MONEY DOESN’T HAVE TO FEEL LIKE A SACRIFICE.
            </span>

            <h3>
              The hardest part of saving isn’t the amount, it’s remembering to
              do it consistently.
            </h3>

            <p>
              That’s where small habits make a big difference. By setting aside
              tiny amounts during everyday spending, saving becomes part of your
              routine rather than a separate task. You don’t need to change how
              you spend, you simply become more aware of it over time.
            </p>
          </div>
        </div>

        {/* CARD 2 */}
        <div
          className="card"
          onMouseEnter={() => setBgColor("#a09f9f")}
          onMouseLeave={() => setBgColor("#F3EFEB")}
        >
          <div className="circle purple"></div>

          <div className="card-content">
            <span className="card-tag">
              KAMETI, REIMAGINED FOR THE DIGITAL AGE
            </span>

            <h3>
              How group savings work inside SahulatPay — transparently and
              securely.
            </h3>

            <p>
              Kameti has always been about trust, community, and shared goals.
              Families, friends, and colleagues have used it for decades to save
              together, month by month. But as lives become busier, keeping
              track of turns, contributions, and reminders can get complicated.
            </p>
          </div>
        </div>

        {/* CARD 3 */}
        <div
          className="card"
          onMouseEnter={() => setBgColor("#a09f9f")}
          onMouseLeave={() => setBgColor("#F3EFEB")}
        >
          <div className="circle blue"></div>

          <div className="card-content">
            <span className="card-tag">
              BUILDING BETTER MONEY HABITS, ONE DECISION AT A TIME
            </span>

            <h3>
              Good money habits aren’t about perfection, they’re about
              awareness.
            </h3>

            <p>
              When people can see where their money goes, they naturally start
              making better decisions. Small insights can lead to better
              choices, whether it’s setting a goal, tracking expenses, or simply
              understanding your monthly flow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}