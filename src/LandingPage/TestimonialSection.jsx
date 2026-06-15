// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef } from "react";
// import { useSpring } from "framer-motion";
// import "../Styles/TestimonialSection.css"

// import React, { useState } from "react";

// export default function TestimonialSection() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const sectionRef = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start 90%", "end start"],
//   });

//   // Door animations
//   // const leftX = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
//   // const rightX = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

// //   const topY = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
// // const bottomY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

// const topScale = useSpring(
//   useTransform(scrollYProgress, [0, 0.5], [1, 0]),
//   { stiffness: 100, damping: 20 }
// );

// const bottomScale = useSpring(
//   useTransform(scrollYProgress, [0, 0.5], [1.5, 0]),
//   { stiffness: 100, damping: 20 }
// );
//   const testimonials = [
//     {
//       comment:
//         "Thank you for your great work on this project in the planning phase and onsite as well. It was a pleasure working together.",
//       name: "Anas Rehman",
//       location: "Karachi",
//       rating: 5,
//     },
//     {
//       comment:
//         "Amazing service and very professional team. Highly recommended!",
//       name: "Ali Khan",
//       location: "Lahore",
//       rating: 4,
//     },
//     {
//       comment:
//         "Smooth experience from start to finish. Great communication.",
//       name: "Sara Ahmed",
//       location: "Islamabad",
//       rating: 5,
//     },
//     {
//       comment:
//         "Very satisfied with the results. Will definitely work again.",
//       name: "Usman Tariq",
//       location: "Multan",
//       rating: 4,
//     },
//     {
//       comment:
//         "Professional and efficient. Loved the collaboration.",
//       name: "Hassan Raza",
//       location: "Faisalabad",
//       rating: 5,
//     },
//   ];

//   const total = testimonials.length;

//   const handleNext = () => {
//     setCurrentIndex((prev) => (prev + 1) % total);
//   };

//   const handlePrev = () => {
//     setCurrentIndex((prev) =>
//       prev === 0 ? total - 1 : prev - 1
//     );
//   };

//   const current = testimonials[currentIndex];

//   return (
//     <section ref={sectionRef} style={{ height: "200vh" }}>
//     <motion.div className="testimonial-section">

//         {/* Purple Left Door */}
//         <motion.div
//           // className="door left-door"
//           // style={{ x: leftX }}
//   className="door top-door"
//   style={{ scaleY: topScale }}
//         />

//         {/* Purple Right Door */}
//         <motion.div
//           // style={{ x: rightX }}
//   className="door bottom-door"
//   style={{ scaleY: bottomScale }}
//         />

//         {/* CONTENT */}
//         <div className="App-numbers">
//           <div>
//             <h3>Downloads</h3>
//             <h2>2,000+</h2>
//           </div>
//           <div>
//             <h3>Bills Paid</h3>
//             <h2>2,000+</h2>
//           </div>
//           <div>
//             <h3>Downloads</h3>
//             <h2>2,000+</h2>
//           </div>
//         </div>

//         <div className="testimonial-content">
//           <p className="testimonial-comment">
//             “{current.comment}”
//           </p>

//           <div className="testimonial-user">
//             <h3>{current.name}</h3>
//             <p>{current.location}</p>
//           </div>

//           <div className="stars">
//             {"⭐".repeat(current.rating)}
//           </div>
//         </div>

//         <div className="testimonial-controls">
//           <button onClick={handlePrev} className="btn-controls left">←</button>
//           <button onClick={handleNext} className="btn-controls right">→</button>

//           <span className="num-controls">
//             {String(currentIndex + 1).padStart(2, "0")} /
//             {String(total).padStart(2, "0")}
//           </span>
//         </div>

//       </motion.div>
//     </section>
//   );
// }


import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import "../Styles/TestimonialSection.css";

/*
  Desktop par Framer Motion ON.
  768px ya us se chhoti screen par Framer Motion OFF.
*/
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.innerWidth > 768;
  });

  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth > 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return isDesktop;
}

export default function TestimonialSection() {
  const isDesktop = useIsDesktop();

  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 90%", "end start"],
  });

  const topScale = useSpring(
    useTransform(scrollYProgress, [0, 0.5], [1, 0]),
    { stiffness: 100, damping: 20 }
  );

  const bottomScale = useSpring(
    useTransform(scrollYProgress, [0, 0.5], [1.5, 0]),
    { stiffness: 100, damping: 20 }
  );

  const testimonials = [
    {
      comment:
        "Thank you for your great work on this project in the planning phase and onsite as well. It was a pleasure working together.",
      name: "Anas Rehman",
      location: "Karachi",
      rating: 5,
    },
    {
      comment: "Amazing service and very professional team. Highly recommended!",
      name: "Ali Khan",
      location: "Lahore",
      rating: 4,
    },
    {
      comment: "Smooth experience from start to finish. Great communication.",
      name: "Sara Ahmed",
      location: "Islamabad",
      rating: 5,
    },
    {
      comment: "Very satisfied with the results. Will definitely work again.",
      name: "Usman Tariq",
      location: "Multan",
      rating: 4,
    },
    {
      comment: "Professional and efficient. Loved the collaboration.",
      name: "Hassan Raza",
      location: "Faisalabad",
      rating: 5,
    },
  ];

  const total = testimonials.length;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const current = testimonials[currentIndex];

  const sectionHeight = isDesktop ? "200vh" : "auto";

  return (
    <section ref={sectionRef} className="testimonial-wrapper" style={{ height: sectionHeight }}>
      <motion.div className="testimonial-section">
        {/* Purple Top Door */}
        {isDesktop && (
          <motion.div
            className="door top-door"
            style={{ scaleY: topScale }}
          />
        )}

        {/* Purple Bottom Door */}
        {isDesktop && (
          <motion.div
            className="door bottom-door"
            style={{ scaleY: bottomScale }}
          />
        )}

        {/* CONTENT */}
        <div className="App-numbers">
          <div>
            <h3>Downloads</h3>
            <h2>100+</h2>
          </div>

          <div>
            <h3>Bills Paid</h3>
            <h2>1,000+</h2>
          </div>

          <div>
            <h3>Top up</h3>
            <h2>1,000+</h2>
          </div>

          <div>
            <h3>Transactions</h3>
            <h2>1,000+</h2>
          </div>

        </div>

        <div className="testimonial-content">
          <p className="testimonial-comment">“{current.comment}”</p>

          <div className="testimonial-user">
            <h3>{current.name}</h3>
            <p>{current.location}</p>
          </div>

          <div className="stars">{"⭐".repeat(current.rating)}</div>
        </div>

        <div className="testimonial-controls">
          <button onClick={handlePrev} className="btn-controls left">
            ←
          </button>

          <button onClick={handleNext} className="btn-controls right">
            →
          </button>
<div>
          <span className="num-controls">
            {String(currentIndex + 1).padStart(2, "0")} /
            {String(total).padStart(2, "0")}
          </span>
</div>
        </div>
      </motion.div>
    </section>
  );
}