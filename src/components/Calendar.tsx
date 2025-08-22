import React from 'react';
import { format, addMonths, subMonths, isSameDay } from 'date-fns';
import { generateCalendarDates } from '../utils/calendarUtils';
import { Meeting } from '../types';
import '../styles/Calendar.scss';

interface CalendarProps {
  currentDate: Date;
  selectedDates: Date[];
  meetings: Meeting[];
  onDateSelect: (date: Date) => void;
  onChangeMonth: (date: Date) => void;
}

const Calendar = ({
  currentDate,
  selectedDates,
  meetings,
  onDateSelect,
  onChangeMonth
}: CalendarProps): React.ReactElement => {
  const calendarDates = generateCalendarDates(currentDate, selectedDates, meetings);
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const nextMonth = () => {
    onChangeMonth(addMonths(currentDate, 1));
  };

  const prevMonth = () => {
    onChangeMonth(subMonths(currentDate, 1));
  };

  const handleDateClick = (date: Date) => {
    onDateSelect(date);
  };

  return React.createElement(
    "div", { className: "calendar" },
    [
      React.createElement("div", { className: "calendar-header", key: "header" }, [
        React.createElement("button", { className: "calendar-btn", onClick: prevMonth, key: "prev" }, "<"),
        React.createElement("h2", { key: "month" }, format(currentDate, 'MMMM yyyy')),
        React.createElement("button", { className: "calendar-btn", onClick: nextMonth, key: "next" }, ">")
      ]),
      React.createElement("div", { className: "calendar-grid", key: "grid" }, [
        ...weekdays.map(day => 
          React.createElement("div", { key: day, className: "calendar-weekday" }, day)
        ),
        ...calendarDates.map((dateObj, index) => {
          const { date, isCurrentMonth, isToday, isSelected, meetings } = dateObj;
          
          return React.createElement(
            "div",
            {
              key: index,
              className: `calendar-day ${isCurrentMonth ? '' : 'faded'} ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`,
              onClick: () => handleDateClick(date)
            },
            [
              React.createElement("div", { className: "calendar-day-header", key: "day-header" }, [
                React.createElement("span", { key: "date" }, format(date, 'd')),
                isSelected ? React.createElement("div", { className: "selected-indicator", key: "indicator" }) : null
              ]),
              
              meetings.length > 0 ? 
                React.createElement("div", { className: "calendar-day-meetings", key: "meetings" }, [
                  React.createElement("span", { className: "meeting-count", key: "count" }, `${meetings.length} meetings`),
                  React.createElement("div", { className: "meeting-classes", key: "classes" }, [
                    ...Array.from(new Set(meetings.map(m => m.student.class_name)))
                      .slice(0, 2)
                      .map(className => 
                        React.createElement("div", { key: className, className: "meeting-class-tag" }, className)
                      ),
                    Array.from(new Set(meetings.map(m => m.student.class_name))).length > 2 ?
                      React.createElement("div", { className: "meeting-class-tag more", key: "more" }, "+") : null
                  ])
                ]) : null
            ]
          );
        })
      ])
    ]
  );
};

export default Calendar;
