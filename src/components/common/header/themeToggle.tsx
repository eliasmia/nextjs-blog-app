"use client";
import { useState } from "react";
import Image from "next/image";
// import ToggleOption from "/images/toggleOption.png";
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  return (
    <div className="flex items-center justify-center">
      
      {/* Toggle Container */}
      <div
        onClick={() => setDark(!dark)}
        className={`relative w-[80px] h-[44px] rounded-full cursor-pointer transition-all duration-500 bg-[#171B21]`}
      >
        {/* Sliding Circle */}
        <div
          className={`absolute top-2 left-1 -translate-y-1 w-[36px] h-[36px] rounded-full flex items-center justify-center
          bg-[#282D33] transition-all duration-500 shadow-lg
          ${dark ? "left-[42px]" : "left-0"}`}
        >
          {/* Icon */}
          {dark ? (
            <span className="text-white text-xl"> &nbsp;</span>
          ) : (
            <span className="text-white text-xl">&nbsp;</span>
          )}
        </div>

        {/* Right Icon (static like design) */}
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
         <Image 
            src="/images/toggleOption1.png" 
            alt="" 
            width={17} 
            height={17} 
            />
        </div>

        {/* Left Icon (static like design) */}
        <div className="absolute left-3 left-2 top-1/2 -translate-y-1/2">
            <Image 
                src="/images/toggleOption.svg" 
                alt="" 
                width={17} 
                height={17} 
            />
        </div>
      </div>
    </div>
  );
}