import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, startOfWeek, endOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarView({ events, onDateSelect, isPersonal = false }) {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const personalEvents = isPersonal ? JSON.parse(localStorage.getItem('userCalendar') || '[]') : [];
  const displayEvents = isPersonal ? personalEvents : events;
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const hasEvent = (day) => {
    return displayEvents.some(event => isSameDay(new Date(event.date), day));
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {format(currentDate, 'MMMM yyyy')}
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={previousMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center font-semibold text-gray-600 py-2 text-sm">
            {day}
          </div>
        ))}

        {days.map((day, index) => (
          <button
            key={index}
            onClick={() => onDateSelect(format(day, 'yyyy-MM-dd'))}
            className={`
              aspect-square p-2 rounded-lg text-sm transition-all
              ${!isSameMonth(day, currentDate) ? 'text-gray-400' : 'text-gray-900'}
              ${hasEvent(day) ? 'bg-blue-100 font-bold text-blue-600 hover:bg-blue-200' : 'hover:bg-gray-100'}
              ${isSameDay(day, new Date()) ? 'ring-2 ring-blue-600' : ''}
            `}
          >
            {format(day, 'd')}
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center space-x-4 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-100 rounded mr-2"></div>
          <span className="text-gray-600">Has Events</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 ring-2 ring-blue-600 rounded mr-2"></div>
          <span className="text-gray-600">Today</span>
        </div>
      </div>
    </div>
  );
}
