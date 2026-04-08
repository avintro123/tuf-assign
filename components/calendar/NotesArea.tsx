"use client";

import { CalendarDays, NotebookPen, ChevronLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useCalendar } from "@/hooks/useCalendar";
import { format } from "date-fns";

const NotesArea = () => {
  const { range, notes, updateNote, viewDate, setRange } = useCalendar();

  const activeDateKey = range.start
    ? format(range.start, "yyyy-MM-dd")
    : `general-${format(viewDate, "yyyy-MM")}`;

  const [localNote, setLocalNote] = useState("");

  useEffect(() => {
    setLocalNote(notes[activeDateKey] || "");
  }, [activeDateKey, notes]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setLocalNote(value);
    updateNote(activeDateKey, value);
  };

  return (
    <div className="flex flex-col gap-4 animate-in slide-in-from-bottom-2 duration-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-800">
          {range.start ? (
            <>
              <CalendarDays className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold">
                Note for {format(range.start, "MMMM d, yyyy")}
              </h3>
            </>
          ) : (
            <>
              <NotebookPen className="w-5 h-5 text-gray-400" />
              <h3 className="font-bold text-gray-500 italic">
                General Monthly Memos
              </h3>
            </>
          )}
        </div>

        {range.start && (
          <button
            onClick={() => setRange(null, null)}
            className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-2 py-1.5 rounded-lg transition-all group"
          >
            <ChevronLeft
              size={14}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            Back to Month
          </button>
        )}
      </div>

      <div className="realtive group">
        <textarea
          value={localNote}
          onChange={handleChange}
          placeholder={
            range.start
              ? "Add a specific note for this date..."
              : "Jot down general memos for the month..."
          }
          className="w-full min-h-[120px] p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-gray-700 leading-relaxed shadow-inner"
        />
        <div className="absolute bottom-3 right-3 text-[10px] text-gray-400 font-medium tracking-tight uppercase opacity-0 group-focus-within:opacity-100 transition-opacity">
          Auto-saving local storage
        </div>
      </div>

      {!range.start && (
        <p className="text-xs text-gray-400 italic">
          Tip: Click date in the calendar to add a specific note to that day.
        </p>
      )}
    </div>
  );
};

export default NotesArea;
