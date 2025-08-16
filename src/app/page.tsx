"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Tag, Download, Star, Headphones, Grid, Search } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const iconRefs = useRef<HTMLDivElement[]>([]);
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const headings = [
    "Sell for Free, Pay Only When You Earn",
    "Instant Payouts, Full Control, No Limits",
    "Buy Once, Download Anytime, Keep Forever",
    "Discover, Buy, and Sell Digital Products",
  ];

  // Typing effect
  useEffect(() => {
    const currentText = headings[textIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayedText.length < currentText.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length + 1));
        }, 70);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % headings.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, textIndex]);

  // Floating icons animation
  useEffect(() => {
    iconRefs.current.forEach((icon, i) => {
      if (icon) {
        gsap.to(icon, {
          y: 20,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
          duration: 3 + i * 0.5,
        });
      }
    });
  }, []);

  const icons = [Tag, Download, Star, Headphones, Grid, Search];
  const positions = [
    { top: "15%", left: "10%" },
    { top: "30%", left: "15%" },
    { top: "70%", left: "20%" },
    { top: "65%", left: "45%" },
    { top: "70%", right: "15%" },
    { top: "30%", right: "12%" },
  ];

  return (
    <main className="relative w-full min-h-screen flex flex-col items-center justify-start overflow-hidden">

      {/* ✅ NAVIGATION BAR */}
      <nav className="w-full bg-[#111] py-3 px-8 flex items-center justify-between shadow-lg">
        {/* Left side - Logo */}
        <button>
          <Image
            src="/3dimli.png"
            alt="3dimli Logo"
            width={120}
            height={40}
            className="h-10 w-auto object-contain"
          />
        </button>

        {/* Middle - Navigation links */}
        <div className="flex space-x-6 text-gray-300 font-medium">
          <a href="#">Home</a>
          <a href="#">Discover</a>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
        </div>

        {/* Right side - Search + Buttons */}
        <div className="flex items-center space-x-5">
          {/* Search box */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="px-3 py-1 rounded-lg bg-gray-800 text-white focus:outline-none"
            />
          </div>

          {/* Discord button (image) */}
          <a
            href="https://discord.com/invite/d48csuWe46"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/discord.png"
              alt="Discord"
              width={120}
              height={120}
              className="h-28 w-28 object-contain cursor-pointer"
            />
          </a>

          {/* Upload button (image) */}
          <button>
            <Image
              src="/upload.png"
              alt="Upload"
              width={120}
              height={120}
              className="h-28 w-28 object-contain"
            />
          </button>
        </div>
      </nav>

      {/* ✅ HERO SECTION with background */}
      <div
        className="relative w-full min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-20"
        style={{
          backgroundImage: "url('/background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Floating icons */}
        {icons.map((Icon, index) => (
          <motion.div
            key={index}
            ref={(el) => {
              if (el) iconRefs.current[index] = el;
            }}
            className="absolute w-14 h-14 bg-gray-800/70 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-lg"
            style={positions[index]}
          >
            <Icon size={22} />
          </motion.div>
        ))}

        {/* Hero text */}
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-snug mb-4">
            {displayedText}
            <span className="animate-pulse">|</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto mb-6">
            Your one-stop digital platform for 3D models and digital creations.
            <br />
            Join our community of creators and collectors today.
          </p>

          {/* CTA button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-gray-900 to-gray-700 text-white font-medium overflow-hidden shadow-lg"
          >
            <span className="relative z-10">Explore all products</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] animate-shine" />
          </motion.button>
        </div>
      </div>
    </main>
  );
}
