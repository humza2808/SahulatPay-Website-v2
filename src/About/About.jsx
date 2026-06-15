import React from 'react';
import { motion ,AnimatePresence  } from "framer-motion";
import { useRef , useState,useEffect } from "react";
import {ReactLenis} from "lenis/react" 
import { useNavigate } from "react-router-dom";


import Navbar from '../LandingPage/Navbar';
import Footer from '../LandingPage/Footer';
import "../Styles/About.css";
import MobileShortImg from "../Assets/mbl-short-image.png";
// import SecretMobileImg from "../Assets/secret-people-img.png";
// import JobImage from "../Assets/job.webp"
import JobImage from "../Assets/JOBIMAGE.webp"

export default function AboutUs() {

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
      <div className='AboutUs-Page'>
      <ReactLenis root>
      <AboutFirstComponent/>
      <WhatWeMadeOf/>
      <OurPeople/>
      <JoinOurTeam/>
      <Footer />
      </ReactLenis>
    </div>
)}

</div>

  );
}

function AboutFirstComponent(){
  return(
<div className='AboutUs-wrapper'>

<motion.div
  className="abous-us-home"
  // initial={{
  //   y: 400,          // neeche se start
  //   scale:2,      // small start
  //   opacity: 0
  // }}
  // animate={{
  //   y: 0,
  //   scale: 1,
  //   opacity: 1
  // }}
  // transition={{
  //   type: "spring",
  //   stiffness: 80,
  //   damping: 16,
  //   duration: 1.8,
  //   delay:0.8
  // }}
  initial={{ opacity: 0, scale: 4 }} // start small and transparent
  animate={{ opacity: 1, scale: 1 ,}}   // grow to full size
transition={{ type: "tween", duration:0.9, ease: "easeIn", delay: 1 }}

/>

  <div className='AboutUs-wrapper-content'>
  <Navbar />

      {/* Top Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1 }}
      className='AboutUS-Home-top'>
        <h4>ABOUT US</h4>
        <h1>
          Finance that feels like <br />it was built for you.
        </h1>
      </motion.div>

      {/* Bottom Section */}
      <motion.div 
              initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0, delay: 0 
        }}
      className='AboutUS-Home-bottom'
      >
        <h1 className='bottom-left'>SAHULAT</h1>
        <motion.img 
          initial={{ opacity: 0, y: 200 }} // start 200px to the right
  animate={{ opacity: 1, y: 0 }}   // move to normal position
  transition={{ duration: 1, delay: 1.4 }}
        src={MobileShortImg} alt="mobile pic" className="Header-mbl-short-img" />
        <h1 className='bottom-right'>PAY</h1>
      </motion.div>
</div>
    </div>
  )
}
//Second Component
function WhatWeMadeOf(){

const CardContent = [
{
  number:1,
  content: "Our name says it all. Every tap, every transfer, every saving goal is designed to feel effortless — because financial tools should remove friction, not add it. If it's complicated, we haven't done our job.",
  cardheding:"Ease is non-negotiable."
},
{
  number:2,
  content: "We don't just move money, we make it move with purpose. Round-up savings, goal-based planning, and behavioral nudges that turn everyday spending into real financial progress. Automatically. Quietly. Powerfully.",
  cardheding:"Money work smarter."
},
{
  number:3,
  content: "Pakistanis have always managed money together, through Kametis, through trust, through community. SahulatPay honors that. We're building the first social finance layer that's native, not bolted on — because money is more powerful when shared.",
  cardheding:"Finance is a community."
}
]
  // Parent stagger
  const container = {
    hidden: {},
    show: {
      transition: {
      },
    },
  };

   // Actual slide animation
  const slideUp = {
    hidden: { y: 120, opacity: 0 },   // neeche se clearly aaye
    show: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeIn"
      }
    },
  };

  return (
    <motion.section
      className="what-section"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.5}}
    >

      <motion.div className="header-content" variants={container}>
        <motion.p variants={container} transition={{ duration: 0.8 }}>
Three beliefs drive every decision we make from how we build features to how we talk to our users.
        </motion.p>

        <motion.h1 variants={container} transition={{ duration: 0.2 }}>
          Not just a wallet. A financial lifestyle.
        </motion.h1>
      </motion.div>


<motion.div className="cards-wrapper">
  {CardContent.map((item, index) => (
    <motion.div key={index} className="card-about" variants={container}>
      <div>
        <motion.span className="card-number" variants={slideUp} transition={{ duration: 0.1 }}>
          {item.number}
        </motion.span>
        <motion.p className="card-text" variants={slideUp} transition={{ duration: 0.1 }}>
          {item.content}
        </motion.p>
      </div>
      <motion.h3 variants={slideUp} transition={{ duration: 0.1 }}>
        {item.cardheding}
      </motion.h3>
    </motion.div>
  ))}
</motion.div>

      
    </motion.section>
  );
};



const people = [
  {
    name: "Tanveer Qureshi",
    role: "Chief Executive Officer",
    image: './assets/PeopleImg/tanveerB.webp',
  },
  {
    name: "Kamran Jawaid",
    role: "Chief Operation Officer",
    image: './assets/PeopleImg/Kamran.webp',
  },
  {
    name: "Hassan Qureshi",
    role: "Assistant Product Manager",
    image: './assets/PeopleImg/hassan.webp',
  },
  {
    name: "Anas Rehman",
    role: "Business Analyst",
    image: './assets/PeopleImg/anas.webp',
  },
  {
    name: "Humzah Rasheed",
    role: "Project Cordinator",
    image: './assets/PeopleImg/humzah.webp',
  },

  {
    name: "Shamraiz Rafique",
    role: "Network and Devops Engineer",
    image: './assets/PeopleImg/Shamraiz.webp',
  },
  {
    name: "Abdul Hadi",
    role: "UI/UX Designer",
    image: './assets/PeopleImg/haadi.webp',
  },
  {
    name: "Waleed Qureshi ",
    role: "Operations Manager",
    image: './assets/PeopleImg/waleed.webp',
  },
  {
    name: "Asif Khan",
    role: "Admin",
    image: './assets/PeopleImg/asif.webp',
  },


];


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
function OurPeople() {
  const itemRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile = useIsMobile(); // hook use karo

  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;
        if (
          elementCenter > viewportCenter - 60 &&
          elementCenter < viewportCenter + 60
        ) {
          setActiveIndex(index);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="people-section">
      <div className="people-header">
        <h1>A small team.<br />An outsized mission.</h1>
        <p>
          We're a tight-knit crew of builders, designers, and fintech thinkers who believe Pakistan's financial future <br /> doesn't need to be borrowed from somewhere else.
        </p>
      </div>

      <div className="people-content">

        {/* LEFT IMAGE — desktop only */}
        {!isMobile && (
          <div className="people-image">
            <motion.div
              animate={{ y: activeIndex * 50 }}
              transition={{ type: "spring", stiffness: 130, damping: 20 }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIndex}
                  src={people[activeIndex].image}
                  alt={people[activeIndex].name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                />
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {/* RIGHT LIST */}
        <div className="people-list">
          {people.map((person, index) => (
            <div
              key={index}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`person-row ${index === activeIndex ? "active" : ""}`}
              onMouseEnter={() => setActiveIndex(index)}
            >
 {isMobile ? (
  <>
    <div className="person-info">
      <span className="person-name">{person.name}</span>
      <span className="person-role">{person.role}</span>
    </div>
    {/* Image sirf active pe — right mein nahi, neeche */}
    {index === activeIndex && (
      <img
        src={person.image}
        alt={person.name}
        className="person-inline-img--active"
      />
    )}
  </>
) : (
  <>
    <span className="person-name">{person.name}</span>
    <span className="person-role">{person.role}</span>
  </>
)}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


function JoinOurTeam() {
  const navigate = useNavigate();

  return (
    <section className="join-section">
      <div className="join-container">

        {/* Left Image Box */}
        <div className="join-image-wrapper ">
            <motion.img
    src={JobImage}
    initial={{ scale: 0 }}
    whileInView={{ scale: 1 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true, amount: 0.4 }}
    className='job-image'
  />
        </div>

        {/* Right Content */}
        <div className="join-content">
          <h1 className="join-heading">Think You Belong on This Team?</h1>
            <p className="join-text">
             We're always looking for people who care deeply about doing things right sharp thinkers who want to build something that matters for millions of Pakistanis.
            </p>
          </div>
            <div className="join-apply">
              <span>Apply here</span>
              <button className="arrow-btn" onClick={() => navigate("/Careers")}>→</button>
            </div>

      </div>
    </section>
  );
}

