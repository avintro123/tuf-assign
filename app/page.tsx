import CalendarHeader from "@/components/calendar/CalendarHeader";
import CalendarGrid from "@/components/calendar/CalendarGrid";
import NotesArea from "@/components/calendar/NotesArea";
import MonthImage from "@/components/calendar/MonthImage";

export default function CalendarPage() {
  return (
    <main className="w-full max-w-5xl bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-200 flex flex-col md:flex-row min-h-[600px]">
      <section className="relative w-full md:w-1/3 bg-blue-600 flex flex-col overflow-hidden min-h-[400px] md:min-h-full">
        <div className="absolute inset-0 z-0">
          <MonthImage />
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-2 bg-gray-900/60 rounded-b-full shadow-md z-30" />

        <div className="relative z-10 py-8 md:py-10 px-5 md:px-7 text-white flex flex-col h-full justify-between flex-grow">
          <CalendarHeader />
        </div>
      </section>

      <section className="w-full md:w-2/3 p-6 md:p-10 flex flex-col gap-8">
        <CalendarGrid />
        <hr className="border-gray-100" />
        <NotesArea />
      </section>
    </main>
  );
}
