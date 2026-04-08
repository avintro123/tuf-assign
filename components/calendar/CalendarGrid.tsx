"use client";

import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  isBefore,
  isSameDay,
  isWithinInterval,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import React from "react";
import DayCell from "./DayCell";
import { useCalendar } from "@/hooks/useCalendar";
import { motion, AnimatePresence } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.01,
    },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const childVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const CalendarGrid = () => {
  const { viewDate, range, setRange } = useCalendar();

  const start = startOfWeek(startOfMonth(viewDate), { weekStartsOn: 1 });
  const end = endOfWeek(endOfMonth(viewDate), { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start, end });

  const handleDateClick = (clickedDate: Date) => {
    if (!range.start || (range.start && range.end)) {
      setRange(clickedDate, null);
    } else if (isBefore(clickedDate, range.start)) {
      setRange(clickedDate, null);
    } else {
      setRange(range.start, clickedDate);
    }
  };

  return (
    <div className="perspective-1000 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={viewDate.toISOString()}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          style={{ transformOrigin: "top" }}
          className="w-full"
        >
          <div className="w-full animate-in fade-in duration-500">
            <div className="grid grid-cols-7 mb-2">
              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="text-center text-[10px] font-bold text-gray-400 tracking-widest pb-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* calander grid */}
            <div className="grid grid-cols-7 border-t border-l border-gray-100 rounded-lg overflow-hidden">
              {days.map((date) => {
                const isSelectedStart = range.start
                  ? isSameDay(date, range.start)
                  : false;
                const isSelectedEnd = range.end
                  ? isSameDay(date, range.end)
                  : false;

                const isInRange =
                  range.start && range.end
                    ? isWithinInterval(date, {
                        start: range.start,
                        end: range.end,
                      })
                    : false;

                return (
                  <motion.div key={date.toISOString()} variants={childVariants}>
                    <DayCell
                      key={date.toISOString()}
                      date={date}
                      isCurrentMonth={date.getMonth() === viewDate.getMonth()}
                      isSelectedStart={isSelectedStart}
                      isSelectedEnd={isSelectedEnd}
                      isInRange={isInRange}
                      onClick={() => handleDateClick(date)}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default CalendarGrid;
