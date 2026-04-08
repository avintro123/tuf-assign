"use client";

import { useCalendar } from "@/hooks/useCalendar";
import { format, addMonths, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CalendarHeader() {
  const { viewDate, setViewDate } = useCalendar();

  const handlePrev = () => setViewDate(subMonths(viewDate, 1));
  const handleNext = () => setViewDate(addMonths(viewDate, 1));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between md:justify-start md:gap-4">
        <button
          onClick={handlePrev}
          aria-label="View previous month"
          className="p-2 hover:bg-white/20 rounded-full transition-all active:scale-90 border border-transparent hover:border-white/30 outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          aria-label="View next month"
          className="p-2 hover:bg-white/20 rounded-full transition-all active:scale-90 border border-transparent hover:border-white/30 outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Typography Section: Dynamic and Animated */}
      <div className="relative h-20 flex flex-col justify-end">
        <h2 className="text-xl opacity-70 font-medium tracking-[0.3em] mb-1 leading-none">
          {format(viewDate, "yyyy")}
        </h2>

        <AnimatePresence mode="wait">
          <motion.h1
            key={format(viewDate, "MMMM")}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="text-2xl md:text-3xl font-black uppercase tracking-tighter leading-none"
          >
            {format(viewDate, "MMMM")}
          </motion.h1>
        </AnimatePresence>
      </div>
    </div>
  );
}
