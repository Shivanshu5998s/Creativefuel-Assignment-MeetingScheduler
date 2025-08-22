// Student data from the API
export interface Student {
  student_name: string;
  meetings: number;
  age: number;
  class_name: string;
  instructor_name: string;
}

// Meeting interface with scheduling details
export interface Meeting {
  id: string;
  student: Student;
  date: string; // ISO format string
  status: 'present' | 'absent' | 'late' | 'scheduled';
  meetingLink?: string;
}

// Calendar Date with meetings
export interface CalendarDate {
  date: Date;
  meetings: Meeting[];
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
}

// Class summary for overview and Excel export
export interface ClassSummary {
  className: string;
  meetingCount: number;
  students: string[];
}

// Daily summary for overview and Excel export
export interface DailySummary {
  date: string;
  totalMeetings: number;
  present: number;
  absent: number;
  late: number;
  scheduled: number;
  classSummaries: Record<string, ClassSummary>;
}
