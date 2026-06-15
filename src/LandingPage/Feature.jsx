import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "../Styles/Feature.css";

import img1 from "../Assets/img1.png";
import img2 from "../Assets/img2.png";
import img3 from "../Assets/img3.png";
import img4 from "../Assets/img4.jpeg";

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

export default function FeatureCard() {
  const isDesktop = useIsDesktop();

  const targetRef1 = useRef(null);
  const targetRef2 = useRef(null);
  const targetRef3 = useRef(null);

  const { scrollYProgress: progress1 } = useScroll({ target: targetRef1, offset: ["start start", "end end"] });
  const { scrollYProgress: progress2 } = useScroll({ target: targetRef2, offset: ["start start", "end end"] });
  const { scrollYProgress: progress3 } = useScroll({ target: targetRef3, offset: ["start start", "end end"] });

  // const scale1 = useTransform(progress1, [0.25, 0.8], [1, 0.88]);
  // const scale2 = useTransform(progress2, [0.25, 0.8], [1, 0.88]);
  // const scale3 = useTransform(progress3, [0.25, 0.8], [1, 0.88]);

  // const rotateX1 = useTransform(progress1, [0.25, 0.9], ["0deg", "14deg"]);
  // const rotateX2 = useTransform(progress2, [0.25, 0.9], ["0deg", "14deg"]);
  // const rotateX3 = useTransform(progress3, [0.25, 0.9], ["0deg", "14deg"]);

  // const rotateZ1 = useTransform(progress1, [0.25, 0.9], ["0deg", "-3.8deg"]);
  // const rotateZ2 = useTransform(progress2, [0.25, 0.9], ["0deg", "3.8deg"]);
  // const rotateZ3 = useTransform(progress3, [0.25, 0.9], ["0deg", "-3.8deg"]);

  // const y1 = useTransform(progress1, [0.25, 0.9], ["0px", "40px"]);
  // const y2 = useTransform(progress2, [0.25, 0.9], ["0px", "40px"]);
  // const y3 = useTransform(progress3, [0.25, 0.9], ["0px", "40px"]);

  const scale1 = useTransform(progress1, [0.5, 0.9], [1, 0.88]);
const scale2 = useTransform(progress2, [0.5, 0.9], [1, 0.88]);
const scale3 = useTransform(progress3, [0.5, 0.9], [1, 0.88]);

const rotateX1 = useTransform(progress1, [0.5, 0.9], ["0deg", "15deg"]);
const rotateX2 = useTransform(progress2, [0.5, 0.9], ["0deg", "15deg"]);
const rotateX3 = useTransform(progress3, [0.5, 0.9], ["0deg", "15deg"]);

const rotateZ1 = useTransform(progress1, [0.5, 0.9], ["0deg", "-3.9deg"]);
const rotateZ2 = useTransform(progress2, [0.5, 0.9], ["0deg", "3.9deg"]);
const rotateZ3 = useTransform(progress3, [0.5, 0.9], ["0deg", "-3.9deg"]);

const y1 = useTransform(progress1, [0.5, 0.9], ["0px", "40px"]);
const y2 = useTransform(progress2, [0.5, 0.9], ["0px", "40px"]);
const y3 = useTransform(progress3, [0.5, 0.9], ["0px", "40px"]);

  const getMotionStyle = (style) => isDesktop ? style : undefined;

  const cards = [
    {
      ref: targetRef1,
      wrapperClass: "parallex-wrapper section-1",
      style: { scale: scale1, rotateX: rotateX1, rotateZ: rotateZ1, y: y1 },
      data: {
        bgImage: img1,
        number: "01",
        mainHeading: "Safe, Secure",
        contentHeading: "Money Moves But We Make Em Safe",
        contentText: "Your wallet shouldn't be a chaos zone. With SahulatPay, your money stays tight & secure from hackers? Nah. Drama? Cancelled. Your coins, your rules, all glow-up approved.",
        Explore: "Explore more",
        bgColor: "#F7FFDC",
      },
    },
    {
      ref: targetRef2,
      wrapperClass: "parallex-wrapper overlap-section section-2",
      style: { scale: scale2, rotateX: rotateX2, rotateZ: rotateZ2, y: y2 },
      data: {
        bgImage: img2,
        number: "02",
        mainHeading: "24/ 7",
        contentHeading: "Squad Level Support.",
        contentText: "Late-night panic over a missing transfer? Don't freak. Our support squad is basically your financial BFF ping us anytime, anywhere. Fast replies, zero judgment, 100% we got you energy.",
        Explore: "Explore more",
        bgColor: "#D1F3F5",
      },
    },
    {
      ref: targetRef3,
      wrapperClass: "parallex-wrapper overlap-section section-3",
      style: { scale: scale3, rotateX: rotateX3, rotateZ: rotateZ3, y: y3 },
      data: {
        bgImage: img3,
        number: "03",
        mainHeading: "One Tap",
        contentHeading: "Money That Doesn't Ghost You",
        contentText: "Bills, transfers, payments, management and crypto learning all in one smooth AF app. No confusing menus, no hidden fees. Just money moves that actually make sense, so you can vibe while your cash flows without ghosting you.",
        Explore: "Explore more",
        bgColor: "#DDD9FF",
      },
    },
  ];

  return (
    <div className="stack-wrapper">
      {cards.map((card, index) => (
        <div key={index} ref={card.ref} className={card.wrapperClass}>
          <div className="parallex-div">
            <motion.div className="parallex" style={getMotionStyle(card.style)}>
              <HighlightSection {...card.data} isDesktop={isDesktop} />
            </motion.div>
          </div>
        </div>
      ))}

      <div className="parallex-last-wrapper overlap-section section-4">
        <div className="parallex-div">
          <motion.div className="parallex">
            <HighlightSection
              bgImage={img4}
              number="04"
              mainHeading="Lifestyle"
              contentHeading="Wallet for Every Mood"
              contentText="Whether you're a foodie, traveler, gamer, or just chillin' at home, SahulatPay adapts. Your cash? Organized and under control. You're spending? Smart and on point. Your lifestyle? Covered. Your vibes? Always thriving."
              Explore="Explore smart savings"
              bgColor="#ffddc4"
              isDesktop={isDesktop}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function HighlightSection({
  bgImage,
  mainHeading,
  number,
  contentHeading,
  contentText,
  Explore,
  bgColor,
  isDesktop,
}) {
  return (
    <div className="card-color" style={{ backgroundColor: bgColor }}>

      {/* 1: mainHeading */}
      <h1 className="card-color-heading">{mainHeading}</h1>

      {/* 2: number + contentHeading */}
      <div className="card-color-content">
        <div className="card-color-left">
          <span className="card-color-number">{number}</span>
          <div className="card-color-text">
            <h2>{contentHeading}</h2>

            {/* Desktop only: p aur button h2 ke neeche */}
            {isDesktop && (
              <>
                <p>{contentText}</p>
                <button className="explore-btn">
                  <span className="btn-text">{Explore}</span>
                  <span className="arrow-box">→</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 3: image */}

      <motion.div
  className="card-color-right"
  style={{ overflow: "hidden" }}  // ✅ yeh add karo
>
  <motion.img
    src={bgImage}
    alt="preview"
    className="card-image"
    initial={{ opacity: 0, scale: 1.15 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: false, amount: 0.3 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  />
</motion.div>

      {/* 4: Mobile only: p aur button image ke baad */}
      {!isDesktop && (
        <div className="card-color-bottom">
          <p>{contentText}</p>
          <button className="explore-btn">
            <span className="btn-text">{Explore}</span>
            <span className="arrow-box">→</span>
          </button>
        </div>
      )}
    </div>
  );
}