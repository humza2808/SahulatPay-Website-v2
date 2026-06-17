import React, { useState, useEffect, useRef , useCallback  } from "react";
import { motion, useScroll, useTransform, useInView,AnimatePresence } from "framer-motion";
import "../Styles/LandingPage.css";
import "../Styles/ServicesSection.css";
import { ReactLenis } from "lenis/react";
import trVideo from "../Assets/HomeScrollerVD1.mp4";

import ProgressBar from "./ProgressBar.jsx";
import ServicesSection from "./ServicesSection.jsx";
import TestimonialSection from "./TestimonialSection.jsx";
import InsideSahulatPay from "./InsideSahulatPay.jsx";
import Footer from "./Footer.jsx";
import Navbar from "./Navbar.jsx";
import FeatureCard from "./Feature.jsx";

//Third Component images
// Desktop images
import Bg1 from "../Assets/SendMoney.jpg";
import Bg2 from "../Assets/billPayments.jpg";
import Bg3 from "../Assets/scanTopay.jpg";

// Mobile images
import Bg1Mobile from "../Assets/CropSendMoney.jpg";
import Bg2Mobile from "../Assets/CropbillPayments.jpg";
import Bg3Mobile from "../Assets/CropscanTopay.jpg";

/*
  Desktop par Framer Motion ON rahega.
  768px ya us se chhoti screen par Framer Motion OFF ho jayega.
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

export default function LandingPage() {
  const [isLoaded, setIsLoaded] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);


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
        <div className="scroll-container">
          <Navbar />

          <ReactLenis root>
            <div className="hero-zoom-stack">
              <div className="hero-back-layer">
                <FirstComponent />
              </div>

              <div className="hero-front-layer">
                <div className="zoom-layer">
                  <ZoomHeroIntro />
                </div>
              </div>
            </div>

            <div className="feature-stack">
              <SecondComponent  currentSlide={currentSlide} slides={slides} />
              <ThirdComponent currentSlide={currentSlide} setCurrentSlide={setCurrentSlide} />
            </div>

            <ServicesSection />
            <FeatureCard />
            <TestimonialSection />
            <InsideSahulatPay />
            <Footer />
          </ReactLenis>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------------------------------
// FIRST COMPONENT
// ----------------------------------------------------------------------------------------------------

function FirstComponent() {
  const isDesktop = useIsDesktop();
  const isMobile = !isDesktop;  // ✅ yeh add karo



  //Framer motion animation for mobile and desktop
  const heroBgMotion = isDesktop
    ? {
        initial: { opacity: 0, scale: 3 },
        animate: { opacity: 1, scale: 1 },
        transition: {
          type: "tween",
          duration: 0.5,
          ease: "easeOut",
          delay: 1,
        },
      }
    : {
        initial: { opacity: 0, scale: 6 },
        animate: { opacity: 1, scale: 1 },
        transition: {
          type: "tween",
          duration: 0.5,
          ease: "easeOut",
          delay: 1,
        },
      };


  //Framer motion animation for mobile and desktop

  const textMotion = isDesktop

      ? {
      initial: { opacity: 0, y: 40 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, delay: 1 },
    }
  : {
      initial: { opacity: 0, y: 30 },  // ✅ mobile animation
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, ease: "easeOut", delay: 0.3 },
    };


  //Framer motion animation for mobile and desktop

  const brandMotion = isDesktop

      ? {
      initial: { opacity: 0, y: 100 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0, delay: 0, ease: [0.16, 1, 0.3, 1] },
    }
  : {
      initial: { opacity: 0, y: 80 },  // ✅ mobile animation
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, ease: "easeOut", delay: 0.5 },
    };

  return (
    <motion.div className="hero-wrapper">
      <motion.div
        className="hero-bg"
        {...heroBgMotion}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          transformOrigin: "center",
        }}
      />
      
      <div className="hero-wrapper-content">
  <div className="header">
    <motion.div className="cpm-1" {...textMotion}>

      {/* Mobile pe title pehle, phir subtitle */}
      {isMobile ? (
        <>
        <div className="mobile">
          <div className="hero-main-text">
            <p className="title">
              One Tap, <br />
              Your <strong>Everyday Payments</strong>
              <br />
              Always In Control
            </p>
          </div>

          <div className="hero-subtitle">
            <p className="subtitle">
              SahulatPay helps you pay,
              <br />
              save, send, and manage your
              <br />
              money—effortlessly.
            </p>
          </div>
          </div>
        </>
      ) : (
        /* Desktop — same purana layout */
        <>
          <div className="hero-main-text">
            <p className="title">
              One Tap, <br />
              Your <strong>Everyday Payments</strong>
              <br />
              Always In Control
            </p>
          </div>

          <div className="hero-subtitle">
            <p className="subtitle">
              SahulatPay helps you pay,
              <br />
              save, send, and manage your
              <br />
              money—effortlessly.
            </p>
          </div>
        </>
      )}

    </motion.div>
  </div>

  <motion.div className="hero-brand-name" {...brandMotion}>
    <h1>SAHULATPAY</h1>
  </motion.div>
</div>
    </motion.div>
  );
}

// ----------------------------------------------------------------------------------------------------
// SECOND COMPONENT
// ----------------------------------------------------------------------------------------------------
function SecondComponent({ currentSlide,slides }) {
  const isMobile = useIsMobile();
 

  return (
    <motion.div className="section2">
      <AnimatePresence mode="wait">
        <motion.h1
          key={currentSlide.bg}
          className="section2-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{
            // backgroundImage: `url(${slides[currentSlide].bg})`,
            backgroundImage: `url(${isMobile ? slides[currentSlide].bgMobile : slides[currentSlide].bgDesktop})`,
            backgroundAttachment: "fixed",   /* ✅ yeh add karo */
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          No lines, no waiting, no paperwork. From coffee bills to shopping, we've
          got every cashless payment covered.
        </motion.h1>
      </AnimatePresence>
    </motion.div>

  );

}

// ----------------------------------------------------------------------------------------------------
// THIRD COMPONENT
// ----------------------------------------------------------------------------------------------------

const slides = [
 
  {
    h1: "Sahulatpay: Send money faster than you cancel plans.",
    bottom: "Instant transfers: Ek tap mein paisa pohonch gaya, no delays, no drama. Splitting chai bills or sending rent, every transfer feels like firing off a text. Fast, simple, done.",
     bgDesktop: Bg1,
    bgMobile: Bg1Mobile
  },

  {
    h1: "Sahulatpay: Bills sorted before the due date even hits.",
    bottom: "Bill payments: Bijli, gas, internet, mobile, all in one place, all in one tap. No queues, no last-date panic, no oops it got disconnected. Pay, done, back to your day. Sorted.",
    bgDesktop: Bg2,
    bgMobile: Bg2Mobile
  },
  {
    h1: "Sahulatpay: Scan to pay faster than you can blink.",
    bottom: "Scan to pay: Point, scan, paisa transferred. Dhaba ho ya designer store, just flash your phone and you're out. No cash fumbling, no card swiping, no awkward change nahi hai moment. Tap and ghost.",
    bgDesktop: Bg3,
    bgMobile: Bg3Mobile
  },
];

function ThirdComponent({ currentSlide, setCurrentSlide  }) {

  const isMobile = useIsMobile();
  const isDesktop = !isMobile;

  const currentBg = isMobile
    ? slides[currentSlide].bgMobile
    : slides[currentSlide].bgDesktop;


  const [progress, setProgress] = useState(0);
  // const [currentSlide, setCurrentSlide] = useState(0);
  const thirdSectionRef = useRef(null);
  const timerRef = useRef(null);

  const isInView = useInView(thirdSectionRef, {
    once: false,
    amount: 0.2,
  });


const startProgress = useCallback(() => {
  setProgress(0);
  clearInterval(timerRef.current);
  timerRef.current = setInterval(() => {
    setProgress((prev) => {
      if (prev >= 100) {
        clearInterval(timerRef.current);
        setCurrentSlide((current) => (current + 1) % slides.length);
        return 100;
      }
      return prev + 10;
    });
  }, 800);
}, [setCurrentSlide]);

  useEffect(() => {
  startProgress();
  return () => clearInterval(timerRef.current);
}, [currentSlide, startProgress]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slideUp = (delay) => {
    if (!isDesktop) {
      return {
        initial: false,
        animate: false,
        transition: { duration: 0 },
      };
    }
    return {
      initial: { y: 80 },
      animate: isInView ? { y: 0 } : { y: 80 },
      transition: {
        duration: 0.5,
        delay,
        ease: "easeOut",
      },
    };
  };

  return (
    <motion.div className="section3" ref={thirdSectionRef}>

    {/* Background — sabse pehle */}
    <AnimatePresence mode="wait">

      <motion.div
  key={currentSlide + "bg"}
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.3, ease: "easeOut" }}
  style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}
>
  <img
    src={currentBg}
    alt=""
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center",
      display: "block",
    }}
  />
</motion.div>

    </AnimatePresence>

    {/* Content — background ke baad */}
    <div style={{
      position: "relative",
      zIndex: 2,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      height: "100%",
    }}>

{/* Dark overlay */}
<div style={{
  position: "absolute",
  inset: 0,
  backgroundColor: "rgba(0, 0, 0, 0.3)", 
  height:"100vh",
  zIndex: 1,
}} />

      <div className="section-3-top">
        <div className="ProgressBar">
          <ProgressBar value={progress} />
        </div>

        <div className="section3-content">
          <div className="motion-mask">
            <motion.h2 {...slideUp(0)}>Highlight features</motion.h2>
          </div>

          <div className="motion-mask">
            <motion.h1 key={currentSlide} {...slideUp(0.15)}>
              {slides[currentSlide].h1}
            </motion.h1>
          </div>

          {isDesktop && (
            <div className="motion-mask">
              <motion.button
                className="scroll-btn"
                {...slideUp(0.3)}
                onClick={handleNext}
              >
                &#8594;
              </motion.button>
            </div>
          )}
        </div>
      </div>

      <div className="section3-bottom">
        <div className="motion-mask">
          <motion.button className="view-btn" {...slideUp(0.1)}>
            VIEW MORE
          </motion.button>
        </div>

        <div className="motion-mask">
          <motion.div className="nav-controls" {...slideUp(0.2)}>
            <span onClick={handlePrev} style={{ cursor: "pointer" }}>Previous</span>
            <span onClick={handleNext} style={{ cursor: "pointer" }}>Next</span>
          </motion.div>
        </div>

        <div className="motion-mask">
          <motion.div
            className="bottom-text"
            key={currentSlide}
            {...slideUp(0.3)}
          >
            {slides[currentSlide].bottom}
          </motion.div>
        </div>
      </div>
      </div>
    </motion.div>
  );
}

// ----------------------------------------------------------------------------------------------------
// ZOOM HERO INTRO
// ----------------------------------------------------------------------------------------------------

function ZoomHeroIntro() {
  const isDesktop = useIsDesktop();
  const zoomRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: zoomRef,
    offset: ["start start", "end end"],
  });

  const width = useTransform(
    scrollYProgress,
    [0, 0.65],
    isDesktop ? ["32px", "100vw"] : ["100%", "100%"],
  );

  const height = useTransform(
    scrollYProgress,
    [0, 0.65],
    isDesktop ? ["40px", "100vh"] : ["100%", "100%"],
  );

  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.65],
    isDesktop ? ["45px", "0px"] : ["24px", "24px"],
  );

  const stickyMotion = isDesktop
    ? {
        initial: { opacity: 0, scale: 0.85 },
        animate: { opacity: 1, scale: 1 },
        transition: {
          delay: 2,
          duration: 0.8,
          ease: "easeOut",
        },
      }
    : {
        initial: false,
        animate: false,
        transition: { duration: 0 },
      };

  return (
    <section ref={zoomRef} className="zoom-hero-wrapper">
      <motion.div className="zoom-hero-sticky" {...stickyMotion}>
        <motion.div
          className="zoom-hero-card"
          style={
            isDesktop
              ? {
                  width,
                  height,
                  borderRadius,
                }
              : undefined
          }
        >
          <video
            className="zoom-video"
            src={trVideo}
            autoPlay
            muted
            loop
            playsInline
          />
        </motion.div>
      </motion.div>
    </section>

  );
}

//Hook second and third component state change
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth <= 768;
  });

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return isMobile;
}