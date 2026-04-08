"use client";

import React, { useMemo } from "react";
import { cn } from "@/lib/utils";
import { format, isToday } from "date-fns";
import { motion } from "framer-motion";
import { useCalendar } from "@/hooks/useCalendar";

interface DayCellProps {
  date: Date;
  isCurrentMonth: boolean;
  isSelectedStart: boolean;
  isSelectedEnd: boolean;
  isInRange: boolean;
  onClick: () => void;
}

const DayCell = ({
  date,
  isCurrentMonth,
  isSelectedStart,
  isSelectedEnd,
  isInRange,
  onClick,
}: DayCellProps) => {
  const { notes, range } = useCalendar();

  const dateKey = useMemo(() => format(date, "yyyy-MM-dd"), [date]);
  const hasNote = !!notes[dateKey];
  const isLoneSelection = isSelectedStart && !range.end;

  return (
    <button
      onClick={onClick}
      type="button"
      className={cn(
        "relative h-16 md:h-24 w-full flex flex-col items-center justify-center transition-all outline-none group border-r border-b border-gray-100 last:border-r-0",
        !isCurrentMonth
          ? "bg-gray-50/40 text-gray-300/60 opacity-50"
          : "bg-white text-gray-700 hover:bg-gray-50/80",
      )}
    >
      {/* 1. THE CONNECTOR (Light Blue Range Bar) */}
      {isInRange && !isLoneSelection && (
        <div
          className={cn(
            "absolute inset-y-3 bg-blue-50 z-0",
            isSelectedStart
              ? "left-1/2 right-0"
              : isSelectedEnd
                ? "left-0 right-1/2"
                : "inset-x-0",
          )}
        />
      )}

      {/* 2. START ANCHOR: Unique layoutId ensures it stays visible */}
      {isSelectedStart && (
        <motion.div
          layoutId="start-anchor"
          className={cn(
            "absolute z-10 bg-blue-600 shadow-md",
            isLoneSelection
              ? "h-10 w-10 md:h-12 md:w-12 rounded-xl"
              : "inset-y-3 left-1 right-0 rounded-l-full",
          )}
          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
        />
      )}

      {/* 3. END ANCHOR: Separate layoutId from the start */}
      {isSelectedEnd && !isLoneSelection && (
        <motion.div
          layoutId="end-anchor"
          className="absolute z-10 inset-y-3 left-0 right-1 bg-blue-600 shadow-md rounded-r-full"
          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
        />
      )}

      {/* 4. CONTENT LAYER */}
      <div className="relative z-20 flex flex-col items-center pointer-events-none">
        <span
          className={cn(
            "text-sm md:text-lg font-bold transition-colors duration-200",
            isSelectedStart || isSelectedEnd
              ? "text-white"
              : isInRange
                ? "text-blue-700"
                : "text-gray-700",
            isToday(date) &&
              !isSelectedStart &&
              !isSelectedEnd &&
              "text-blue-600 underline decoration-2 underline-offset-4",
          )}
        >
          {format(date, "d")}
        </span>

        {hasNote && (
          <div
            className={cn(
              "mt-1 w-1.5 h-1.5 rounded-full",
              isSelectedStart || isSelectedEnd ? "bg-white" : "bg-blue-400",
            )}
          />
        )}
      </div>
    </button>
  );
};

export default DayCell;
