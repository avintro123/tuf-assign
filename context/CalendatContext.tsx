"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { isSameDay, parseISO, format } from "date-fns";

interface CalendarState {
  viewDate: Date;
  range: { start: Date | null; end: Date | null };
  notes: Record<string, string>;
}

interface CalendarContextType extends CalendarState {
  setViewDate: (date: Date) => void;
  setRange: (start: Date | null, end: Date | null) => void;
  updateNote: (date: string, note: string) => void;
}

export const CalendarContext = createContext<CalendarContextType | undefined>(
  undefined,
);

export const CalendarProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [viewDate, setViewDate] = useState(new Date(2026, 0, 1));
  const [range, setRangeInternal] = useState<{
    start: Date | null;
    end: Date | null;
  }>({
    start: null,
    end: null,
  });
  const [notes, setNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    const savedNotes = localStorage.getItem("calendar_notes");
    if (savedNotes) setNotes(JSON.parse(savedNotes));
  }, []);

  const setRange = (start: Date | null, end: Date | null) => {
    setRangeInternal({ start, end });
  };

  const updateNote = (date: string, note: string) => {
    const newNotes = { ...notes, [date]: note };
    setNotes(newNotes);
    localStorage.setItem("calendar_notes", JSON.stringify(newNotes)); //
  };

  return (
    <CalendarContext.Provider
      value={{ viewDate, range, notes, setViewDate, setRange, updateNote }}
    >
      {children}
    </CalendarContext.Provider>
  );
};
