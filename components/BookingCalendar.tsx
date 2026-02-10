import React, { useState } from 'react';
import { Tour, TourDate } from '../types';
import { ChevronLeft, ChevronRight, Users, Info } from 'lucide-react';

interface BookingCalendarProps {
  tour: Tour;
  onDateSelect: (dateStr: string) => void;
  selectedDate: string | null;
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({ tour, onDateSelect, selectedDate }) => {
  const [currentMonthOffset, setCurrentMonthOffset] = useState(0);

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay(); // 0 = Sun

  const today = new Date();
  const viewDate = new Date(today.getFullYear(), today.getMonth() + currentMonthOffset, 1);
  const monthName = viewDate.toLocaleString('ru-RU', { month: 'long', year: 'numeric' });
  const capitalizedMonth = monthName.charAt(0).toUpperCase() + monthName.slice(1);

  const daysInMonth = getDaysInMonth(viewDate.getFullYear(), viewDate.getMonth());
  // Adjust starting day so Monday is 0 (RU standard)
  let startDay = getFirstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth()) - 1;
  if (startDay < 0) startDay = 6;

  const renderDays = () => {
    const days = [];
    // Empty slots for previous month
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-10 w-full"></div>);
    }

    // Days
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${viewDate.getFullYear()}-${String(viewDate.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      
      const tourDateInfo = tour.dates.find(td => td.date === dateStr);
      let statusClass = "bg-gray-50 text-gray-300 cursor-not-allowed"; // Default unavailable
      let isClickable = false;

      if (tourDateInfo) {
        if (tourDateInfo.status === 'booked') {
          statusClass = "bg-red-100 text-red-400 cursor-not-allowed border border-red-200";
        } else if (tourDateInfo.status === 'available') {
          statusClass = "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer border border-emerald-200 font-medium";
          isClickable = true;
        } else if (tourDateInfo.status === 'limited') {
           statusClass = "bg-amber-50 text-amber-700 hover:bg-amber-100 cursor-pointer border border-amber-200 font-medium";
           isClickable = true;
        }
      }

      if (selectedDate === dateStr) {
        statusClass = "bg-mountain-600 text-white font-bold ring-2 ring-mountain-300 ring-offset-1";
      }

      days.push(
        <button
          key={dateStr}
          disabled={!isClickable}
          onClick={() => isClickable && onDateSelect(dateStr)}
          className={`h-10 w-full rounded-md flex items-center justify-center text-sm transition-all relative group ${statusClass}`}
        >
          {d}
          {tourDateInfo && isClickable && (
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
              Мест: {tourDateInfo.spotsLeft}
            </span>
          )}
        </button>
      );
    }
    return days;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div className="flex justify-between items-center mb-4">
        <button 
          onClick={() => setCurrentMonthOffset(prev => prev - 1)}
          className="p-1 hover:bg-gray-100 rounded-full"
          disabled={currentMonthOffset === 0} // Prevent going to past
        >
          <ChevronLeft className={`w-5 h-5 ${currentMonthOffset === 0 ? 'text-gray-300' : 'text-gray-600'}`} />
        </button>
        <h3 className="text-lg font-semibold text-gray-800">{capitalizedMonth}</h3>
        <button 
          onClick={() => setCurrentMonthOffset(prev => prev + 1)}
          className="p-1 hover:bg-gray-100 rounded-full"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2 text-center text-xs font-medium text-gray-400 uppercase">
        <div>Пн</div><div>Вт</div><div>Ср</div><div>Чт</div><div>Пт</div><div>Сб</div><div>Вс</div>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {renderDays()}
      </div>
      
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
         <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-300"></div> Свободно</div>
         <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-amber-100 border border-amber-300"></div> Мало мест</div>
         <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-red-100 border border-red-300"></div> Занято</div>
      </div>
    </div>
  );
};

export default BookingCalendar;
