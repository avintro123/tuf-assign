"use client";

import React from "react";
import { useCalendar } from "@/hooks/useCalendar";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Mapping of month index (0-11) to the images provided in the public folder.
 * Note: 'may.png' was missing in the directory, so a placeholder is used as fallback.
 */
const MONTH_IMAGES: Record<number, string> = {
  0: "/jan.png",
  1: "/feb.png",
  2: "/mar.png",
  3: "/apr.png",
  4: "/may.png",
  5: "/jun.png",
  6: "/jul.png",
  7: "/aug.png",
  8: "/sep.png",
  9: "/oct.png",
  10: "/nov.png",
  11: "/dec.png",
};

const MonthImage = () => {
  const { viewDate } = useCalendar();
  const monthIndex = viewDate.getMonth();
  const imgSrc = MONTH_IMAGES[monthIndex];

  return (
    <div className="w-full h-full relative overflow-hidden shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.img
          key={imgSrc}
          src={imgSrc}
          alt={format(viewDate, "MMMM")}
          initial={{ opacity: 0, filter: "blur(10px)", scale: 1.1 }}
          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)", scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback to a high-quality landscape if the specific month image is missing
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop";
          }}
        />
      </AnimatePresence>

      {/* More robust gradient overlay for full-sidebar text legibility */}
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-black/30 pointer-events-none" />
    </div>
  );
};

export default MonthImage;
