import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
  isSameDay
} from 'date-fns';
import { CalendarDate, Meeting } from '../types';

export const generateCalendarDates = (
  currentDate: Date,
  selectedDates: Date[] = [],
  meetings: Meeting[] = []
): CalendarDate[] => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  
  const calendarStart = startOfWeek(monthStart);
  
  const calendarEnd = endOfWeek(monthEnd);
  
  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd
  });
  
  return calendarDays.map(day => {
    const dayStr = format(day, 'yyyy-MM-dd');
    
    const dayMeetings = meetings.filter(
      meeting => meeting.date === dayStr
    );
    
    return {
      date: day,
      meetings: dayMeetings,
      isCurrentMonth: isSameMonth(day, currentDate),
      isToday: isToday(day),
      isSelected: selectedDates.some(selectedDate => isSameDay(selectedDate, day))
    };
  });
};

export const groupMeetingsByClass = (meetings: Meeting[]): Record<string, Meeting[]> => {
  return meetings.reduce((acc, meeting) => {
    const className = meeting.student.class_name;
    
    if (!acc[className]) {
      acc[className] = [];
    }
    
    acc[className].push(meeting);
    
    return acc;
  }, {} as Record<string, Meeting[]>);
};

export const getMeetingStatsByDate = (meetings: Meeting[]): {
  total: number;
  present: number;
  absent: number;
  late: number;
  scheduled: number;
} => {
  const stats = {
    total: meetings.length,
    present: 0,
    absent: 0,
    late: 0,
    scheduled: 0
  };
  
  meetings.forEach(meeting => {
    stats[meeting.status]++;
  });
  
  return stats;
};

export const getMeetingStatsByDateAndClass = (
  meetings: Meeting[],
  dates: Date[]
): Record<string, {
  total: number;
  classes: Record<string, number>;
  stats: { 
    present: number; 
    absent: number; 
    late: number; 
    scheduled: number;
  };
}> => {
  const result: Record<string, any> = {};
  
  const dateStrings = dates.map(date => format(date, 'yyyy-MM-dd'));
  
  dateStrings.forEach(dateStr => {
    result[dateStr] = {
      total: 0,
      classes: {},
      stats: {
        present: 0,
        absent: 0,
        late: 0,
        scheduled: 0
      }
    };
  });
  
  meetings.forEach(meeting => {
    const dateStr = meeting.date;
    
    if (!result[dateStr]) return;
    
    const className = meeting.student.class_name;
    
    result[dateStr].total++;
    
    if (!result[dateStr].classes[className]) {
      result[dateStr].classes[className] = 0;
    }
    result[dateStr].classes[className]++;
    
    result[dateStr].stats[meeting.status]++;
  });
  
  return result;
};
