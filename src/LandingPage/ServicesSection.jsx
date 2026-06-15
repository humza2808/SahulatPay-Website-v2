
// import React, { useRef, useState, useEffect } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import "../Styles/ServicesSection.css";

// const services = [
//   { name: "Electricity", logo: './assets/ServiceImg/Icon-01.webp' },
//   { name: "Gas", logo: "./assets/ServiceImg/Icon-02.webp" },
//   { name: "Water", logo: "./assets/ServiceImg/Icon-03.webp" },
//   { name: "Mobile", logo: "./assets/ServiceImg/Icon-04.webp" },
//   { name: "Internet", logo: "./assets/ServiceImg/Icon-05.webp" },
//   { name: "Landline", logo: "./assets/ServiceImg/Icon-06.webp" },
//   { name: "Credit Cards", logo: "./assets/ServiceImg/Icon-07.webp" },
//   { name: "Loans", logo: "./assets/ServiceImg/Icon-08.webp" },
//   { name: "Insurance", logo: "./assets/ServiceImg/Icon-09.webp" },
//   { name: "Rent", logo: "./assets/ServiceImg/Icon-10.webp" },
//   { name: "School Fees", logo: "./assets/ServiceImg/Icon-11.webp" },
//   { name: "College Fees", logo: "./assets/ServiceImg/Icon-12.webp" },
//   { name: "Tolls", logo: "./assets/ServiceImg/Icon-13.webp" },
//   { name: "Transport", logo: "./assets/ServiceImg/Icon-14.webp" },
//   { name: "Taxes", logo: "./assets/ServiceImg/Icon-16.webp" },
//   { name: "Airline", logo: "./assets/ServiceImg/Icon-15.webp" },
//   { name: "Challans", logo: "./assets/ServiceImg/Icon-17.webp" },
//   { name: "E-commerce", logo: "./assets/ServiceImg/Icon-18.webp" },
// ];
// export default function ServicesSection() {

//   const sectionRef = useRef(null);
//   const itemRefs = useRef([]);
//   const [activeIndex, setActiveIndex] = useState(0);

//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start start", "end start"]
//   });

//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

//   // 🎯 Detect center item
//   useEffect(() => {
//     const handleScroll = () => {
//       const viewportCenter = window.innerHeight / 2;

//       itemRefs.current.forEach((el, index) => {
//         if (!el) return;

//         const rect = el.getBoundingClientRect();
//         const elementCenter = rect.top + rect.height / 2;

//         if (
//           elementCenter > viewportCenter - 50 &&
//           elementCenter < viewportCenter + 50
//         ) {
//           setActiveIndex(index);
//         }
//       });
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (

//     <div className="services-section" ref={sectionRef}>

//       {/* LEFT */}
//       <div className="services-left">
//         <p>We are proud to have worked with</p>
//       </div>

//   {/* CENTER + RIGHT wrapper */}
//   <div className="services-cr-wrapper">
     
//       {/* CENTER */}
//       <motion.div className="services-center" style={{ y }}>
//         {services.map((service, index) => (
//           <h1
//             key={index}
//             ref={(el) => (itemRefs.current[index] = el)}
//             className={index === activeIndex ? "active" : ""}
//           >
//             {service.name}
//           </h1>
//         ))}
      
//       </motion.div>

//       {/* RIGHT */}
//       <div className="services-right">
//         <motion.div
//           key={activeIndex}
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.4 }}
//           className="logo-box"
//         >

//     <img
//       src={services[activeIndex].logo}  // Dynamically load the logo image
//       alt=""
//       className="logo-icon"  // You can apply the same styling as before
//     />


//         </motion.div>
//       </div> 

// </div>
// </div>


//   );


// }



import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "../Styles/ServicesSection.css";

const services = [
  { name: "Electricity", logo: "./assets/ServiceImg/Icon-01.webp" },
  { name: "Gas", logo: "./assets/ServiceImg/Icon-02.webp" },
  { name: "Water", logo: "./assets/ServiceImg/Icon-03.webp" },
  { name: "Mobile", logo: "./assets/ServiceImg/Icon-04.webp" },
  { name: "Internet", logo: "./assets/ServiceImg/Icon-05.webp" },
  { name: "Landline", logo: "./assets/ServiceImg/Icon-06.webp" },
  { name: "Credit Cards", logo: "./assets/ServiceImg/Icon-07.webp" },
  { name: "Loans", logo: "./assets/ServiceImg/Icon-08.webp" },
  { name: "Insurance", logo: "./assets/ServiceImg/Icon-09.webp" },
  { name: "Rent", logo: "./assets/ServiceImg/Icon-10.webp" },
  { name: "School Fees", logo: "./assets/ServiceImg/Icon-11.webp" },
  { name: "College Fees", logo: "./assets/ServiceImg/Icon-12.webp" },
  { name: "Tolls", logo: "./assets/ServiceImg/Icon-13.webp" },
  { name: "Transport", logo: "./assets/ServiceImg/Icon-14.webp" },
  { name: "Taxes", logo: "./assets/ServiceImg/Icon-16.webp" },
  { name: "Airline", logo: "./assets/ServiceImg/Icon-15.webp" },
  { name: "Challans", logo: "./assets/ServiceImg/Icon-17.webp" },
  { name: "E-commerce", logo: "./assets/ServiceImg/Icon-18.webp" },
];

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

export default function ServicesSection() {
  const isDesktop = useIsDesktop();

  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;

      itemRefs.current.forEach((el, index) => {
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;

        if (
          elementCenter > viewportCenter - 50 &&
          elementCenter < viewportCenter + 50
        ) {
          setActiveIndex(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoMotionProps = isDesktop
    ? {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.4 },
      }
    : {
        initial: false,
        animate: false,
        transition: { duration: 0 },
      };

  return (
    <div className="services-section" ref={sectionRef}>
      {/* LEFT */}
      <div className="services-left">
        <p>Everything you need to pay, in one place</p>
      </div>

 {/* CENTER */}
<motion.div
  className="services-center"
  style={isDesktop ? { y } : undefined}
>
  {services.map((service, index) => (
    <h1
      key={index}
      ref={(el) => (itemRefs.current[index] = el)}
      className={index === activeIndex ? "active" : ""}
    >
      <span>{service.name}</span>
      <img
        src={service.logo}
        alt={service.name}
        className="inline-logo"
      />
    </h1>
  ))}
</motion.div>

{/* RIGHT — sirf desktop pe dikhega */}
<div className="services-right">
  <motion.div
    key={activeIndex}
    className="logo-box"
    {...logoMotionProps}
  >
    <img
      src={services[activeIndex].logo}
      alt={services[activeIndex].name}
      className="logo-icon"
    />
  </motion.div>
</div>

      
    </div>
  );
}