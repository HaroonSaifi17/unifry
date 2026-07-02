"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import envelope from "@/assets/icons/envelope.svg";
import telephone from "@/assets/icons/telephone.svg";
import brandLogo from "@/assets/icons/brand-logo.svg";

export default function Footer() {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <>
      <footer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-0 py-10 lg:py-20 capitalize font-medium">
        <div className="space-y-4 font-medium">
          <img
            src={brandLogo}
            alt="logo"
            width={100}
            height={34}
            className="w-20 lg:w-[100px]"
          />
          <div className="flex items-center gap-x-2 text-sm lg:text-base">
            <img
              src={envelope}
              alt="mail"
              width={20}
              height={20}
              className="w-4 h-4 lg:w-5 lg:h-5"
            />
            help@frybix.com
          </div>
          <div className="flex items-center gap-x-2 text-sm lg:text-base">
            <img
              src={telephone}
              alt="phone"
              width={20}
              height={20}
              className="w-4 h-4 lg:w-5 lg:h-5"
            />
            +1 234 456 678 89
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl lg:text-[32px] font-medium">Links</h2>
          <ul className="space-y-3 lg:space-y-4 text-sm lg:text-base">
            <li>Home</li>
            <li>About Us</li> <li>Bookings</li> <li>Blog</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl lg:text-[32px] font-medium">Legal</h2>
          <ul className="space-y-3 lg:space-y-4 text-sm lg:text-base">
            <li>terms of use</li>
            <li>privacy policy</li> <li>cookie policy</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl lg:text-[32px] font-medium">Product</h2>
          <ul className="space-y-3 lg:space-y-4 text-sm lg:text-base">
            <li>take tour</li>
            <li>live chat</li> <li>reveiws</li>
          </ul>
        </div>
        <div className="space-y-4 col-span-2 md:col-span-3 lg:col-span-1">
          <h2 className="text-2xl lg:text-[32px] font-medium">Newsletter</h2>
          <p className="text-sm lg:text-base">Stay up to date</p>
          <div className="w-full lg:w-[340px] h-[56px] lg:h-[81px] flex gap-x-2 rounded bg-white p-1.5 lg:p-2.5 font-medium">
            <input
              type="text"
              placeholder="Your email"
              className="w-full h-full px-2 lg:px-4 outline-none text-sm lg:text-base"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
            <button className="bg-black text-white rounded-lg h-full px-4 lg:px-10 hover:bg-[#ff5555] cursor-pointer hover:scale-[102%] transition-transform text-sm lg:text-base shrink-0">
              <AnimatePresence mode="wait">
                {isFocused ? (
                  <motion.span
                    key="icon"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center"
                  >
                    <Mail size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="text"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    Subscribe
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </footer>
      <div className="text-white text-center flex flex-col justify-center items-center w-full">
        <div className="bg-gradient-to-r from-[#16161600] from-0% via-50% via-[#696969] to-[#16161600] to-100% h-[1px] w-full" />
        <p className="my-6 lg:my-10 text-black font-medium text-sm lg:text-base">
          &copy; Copyright 2025 uifry.com all rights reserved
        </p>
      </div>
    </>
  );
}
