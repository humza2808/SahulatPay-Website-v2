

// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";
// import NavImg from "../Assets/Nav-img.svg";
// import "../Styles/Navbar.css";


// // Mobile Navbar
// function useIsMobile() {
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const check = () => setIsMobile(window.innerWidth <= 768);
//     check();
//     window.addEventListener("resize", check);
//     return () => window.removeEventListener("resize", check);
//   }, []);

//   return isMobile;
// }

// // Desktop Navbar
// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [transitioning, setTransitioning] = useState(false);
//   const isMobile = useIsMobile();
//   const navigate = useNavigate();

//   const toggleMenu = () => setMenuOpen(!menuOpen);

//   const handleLinkClick = (e, to) => {
//     e.preventDefault();
//     setTransitioning(true);
//     setTimeout(() => {
//       setMenuOpen(false);
//       setTransitioning(false);
//       navigate(to);
//     }, 1200);
//   };



//   return (
//     <>
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 0.5 }}
//         className="navbar"
//       >
//         {/* LEFT */}
//         <div className="nav-left">
//           {isMobile ? (
//             <Link to="/" className="logo-text">
//               <img src={NavImg} alt="nav-image" className="nav-logo" />
//             </Link>
//           ) : !menuOpen ? (
//             <button className="menu-btn" onClick={toggleMenu}>
//               <span className="menu-icon menu-icon-open"> ━<br /> ━ </span>
//               MENU
//             </button>
//           ) : (
//             <button className="menu-btn" onClick={toggleMenu}>
//               <span className="menu-icon menu-icon-close">x</span>
//               CLOSE
//             </button>
//           )}
//         </div>

//         {/* CENTER — desktop only */}
//         {!isMobile && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.6, delay: 0.5 }}
//             className="nav-center"
//           >
//             <Link to="/" className="logo-text">
//               <img src={NavImg} alt="nav-image" className="nav-logo" style={{ mixBlendMode: "difference" }} />

//             </Link>
//           </motion.div>
//         )}

//         {/* RIGHT */}
//         <div className="nav-right">
//           {isMobile ? (
//             <button className="hamburger-btn" onClick={toggleMenu}>
//               {menuOpen ? (
//                 <span className="hamburger-icon">✕</span>
//               ) : (
//                 <span className="hamburger-icon">≡</span>
//               )}
//             </button>
//           ) : (
//             // <button className="download-btn">DOWNLOAD APP!</button>
//             <a href="https://play.google.com/store/apps/details?id=pk.sahulatpay.app" target="_blank" rel="noopener noreferrer">
//   <button className="download-btn">DOWNLOAD APP!</button>
// </a>
//           )}
//         </div>
//       </motion.div>

//       {/* OVERLAY MENU */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             className="menu-container"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.1 }}
//             key="menu"
//           >
//             <motion.div
//               className="menu-overlay"
//               initial={{ scale: 0, rotate: 8 }}
//               animate={{
//                 x: 0,
//                 scale: transitioning ? 3 : 1,
//                 rotate: transitioning ? 1 : 8,
//                 clipPath: transitioning
//                   ? "polygon(0 0%, 100% 0%, 100% 0%, 0 100%)"
//                   : "polygon(0 0%, 100% 0%, 90% 100%)",
//               }}
//               transition={{ duration: 0.8, ease: "easeInOut" }}
//               style={{ transformOrigin: "top left" }}
//             />

//             <div className="menu-content">
//               <motion.div
//                 className="menu-links"
//                 initial={{ opacity: 0, y: 40 }}
//                 animate={{
//                   opacity: transitioning ? 0 : 1,
//                   y: transitioning ? 40 : 0,
//                 }}
//                 transition={{ duration: 0.2, delay: 0.4 }}
//                 exit={{ opacity: 0, y: 40 }}
//               >
//                 <a href="/LandingPage" onClick={(e) => handleLinkClick(e, "/LandingPage")}>Home</a>
//                 <a href="/about" onClick={(e) => handleLinkClick(e, "/about")}>About</a>
//                 <a href="/cookies" onClick={(e) => handleLinkClick(e, "/cookies")}>Cookies</a>
//                 <a href="/legal" onClick={(e) => handleLinkClick(e, "/legal")}>Terms</a>
//                 <a href="/ContactUs" onClick={(e) => handleLinkClick(e, "/ContactUs")}>Contact</a>
//                 <a href="/Careers" onClick={(e) => handleLinkClick(e, "/Careers")}>Careers</a>
//               </motion.div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import NavImg from "../Assets/Nav-img.svg";
import NavImgWhite from "../Assets/Nav-img-white.svg";
import "../Styles/Navbar.css";

function useIsMobile() {
  
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
}

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [logoDark, setLogoDark] = useState(false);
  const isMobile = useIsMobile();
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLinkClick = (e, to) => {
    e.preventDefault();
    setTransitioning(true);
    setTimeout(() => {
      setMenuOpen(false);
      setTransitioning(false);
      navigate(to);
    }, 1200);
  };

  useEffect(() => {
    const handleScroll = () => {


const navbarY = 40;
  
  // Cards ki positions check karo
  const cards = document.querySelectorAll(".card-color");
  const stackWrapper = document.querySelector(".stack-wrapper");
  
  let isDark = false;

  // Pehle stack-wrapper check karo
  if (stackWrapper) {
    const rect = stackWrapper.getBoundingClientRect();
    if (rect.top <= navbarY && rect.bottom >= navbarY) {
      isDark = true; // stack-wrapper visible hai
    }
  }

  // Phir cards check karo — agar koi card cover kar raha hai toh dark nahi
  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top <= navbarY && rect.bottom >= navbarY) {
      isDark = false; // card cover kar raha hai — logo dark rakho
    }
  });

  // Baaki dark sections
  const otherDarkSections = [
        document.querySelector(".footer"),
        document.querySelector(".services-section"),
        document.querySelector(".what-section"),
        document.querySelector(".people-section"),
        document.querySelector(".random"),
  ];

  otherDarkSections.forEach((section) => {
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.top <= navbarY && rect.bottom >= navbarY) {
      isDark = true;
    }
  });

  setLogoDark(isDark);
};






    //   const darkSections = [
        // document.querySelector(".footer"),
        // document.querySelector(".services-section"),
        // document.querySelector(".what-section"),
        // document.querySelector(".people-section"),
        // document.querySelector(".random"),
    //   ];

    //   let isDark = false;
    //   darkSections.forEach((section) => {
    //     if (!section) return;
    //     const rect = section.getBoundingClientRect();
    //     if (rect.top <= 80 && rect.bottom >= 80) {
    //       isDark = true;
    //     }
    //   });

    //   setLogoDark(isDark);
    // };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="navbar"
      >
        {/* LEFT */}
        <div className="nav-left">
          {isMobile ? (
            <Link to="/" className="logo-text">
              <img
                src={logoDark ? NavImgWhite : NavImg}
                alt="nav-image"
                className="nav-logo"
              />
            </Link>
          ) : !menuOpen ? (
            <button className="menu-btn" onClick={toggleMenu}>
              <span className="menu-icon menu-icon-open"> ━<br /> ━ </span>
              MENU
            </button>
          ) : (
            <button className="menu-btn" onClick={toggleMenu}>
              <span className="menu-icon menu-icon-close">x</span>
              CLOSE
            </button>
          )}
        </div>

        {/* CENTER — desktop only */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="nav-center"
          >
            <Link to="/" className="logo-text">
              <img
                src={logoDark ? NavImgWhite : NavImg}
                alt="nav-image"
                className="nav-logo"
              />
            </Link>
          </motion.div>
        )}

        {/* RIGHT */}
        <div className="nav-right">
          {isMobile ? (
            <button className="hamburger-btn" onClick={toggleMenu}>
              {menuOpen ? (
                <span className="hamburger-icon">✕</span>
              ) : (
                <span className="hamburger-icon">≡</span>
              )}
            </button>
          ) : (
            <a
              href="https://play.google.com/store/apps/details?id=pk.sahulatpay.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="download-btn">DOWNLOAD APP!</button>
            </a>
          )}
        </div>
      </motion.div>

      {/* OVERLAY MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menu-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            key="menu"
          >
            <motion.div
              className="menu-overlay"
              initial={{ scale: 0, rotate: 8 }}
              animate={{
                x: 0,
                scale: transitioning ? 3 : 1,
                rotate: transitioning ? 1 : 8,
                clipPath: transitioning
                  ? "polygon(0 0%, 100% 0%, 100% 0%, 0 100%)"
                  : "polygon(0 0%, 100% 0%, 90% 100%)",
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              style={{ transformOrigin: "top left" }}
            />

            <div className="menu-content">
              <motion.div
                className="menu-links"
                initial={{ opacity: 0, y: 40 }}
                animate={{
                  opacity: transitioning ? 0 : 1,
                  y: transitioning ? 40 : 0,
                }}
                transition={{ duration: 0.2, delay: 0.4 }}
                exit={{ opacity: 0, y: 40 }}
              >
                <a href="/LandingPage" onClick={(e) => handleLinkClick(e, "/LandingPage")}>Home</a>
                <a href="/about" onClick={(e) => handleLinkClick(e, "/about")}>About</a>
                <a href="/cookies" onClick={(e) => handleLinkClick(e, "/cookies")}>Cookies</a>
                <a href="/legal" onClick={(e) => handleLinkClick(e, "/legal")}>Terms</a>
                <a href="/ContactUs" onClick={(e) => handleLinkClick(e, "/ContactUs")}>Contact</a>
                <a href="/Careers" onClick={(e) => handleLinkClick(e, "/Careers")}>Careers</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}