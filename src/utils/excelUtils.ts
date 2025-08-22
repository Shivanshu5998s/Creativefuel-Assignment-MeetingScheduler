import { utils, writeFile } from 'xlsx';
import { Meeting, DailySummary } from '../types';
import { format } from 'date-fns';

export const exportToExcel = (meetings: Meeting[], selectedDates: Date[], summaries: Record<string, DailySummary>) => {
  const workbook = utils.book_new();
  
  const overviewData: any[] = [
    ['Date', 'Total Meetings', 'Present', 'Absent', 'Late', 'Scheduled']
  ];
  
  Object.values(summaries).forEach(summary => {
    const formattedDate = format(new Date(summary.date), 'MMM dd, yyyy');
    overviewData.push([
      formattedDate,
      summary.totalMeetings,
      summary.present,
      summary.absent,
      summary.late,
      summary.scheduled
    ]);
  });
  
  const overviewSheet = utils.aoa_to_sheet(overviewData);
  utils.book_append_sheet(workbook, overviewSheet, 'Overview');
  
  const classData: any[] = [
    ['Date', 'Class', 'Number of Meetings']
  ];
  
  Object.values(summaries).forEach(summary => {
    const formattedDate = format(new Date(summary.date), 'MMM dd, yyyy');
    
    Object.values(summary.classSummaries).forEach(classSummary => {
      classData.push([
        formattedDate,
        classSummary.className,
        classSummary.meetingCount
      ]);
    });
  });
  
  const classSheet = utils.aoa_to_sheet(classData);
  utils.book_append_sheet(workbook, classSheet, 'Class Summary');
  
  selectedDates.forEach(date => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const formattedDate = format(date, 'MMM_dd_yyyy');
    
    const dateMeetings = meetings.filter(m => m.date === dateStr);
    
    if (dateMeetings.length > 0) {
      const meetingsData: any[] = [
        ['Student Name', 'Class', 'Age', 'Instructor', 'Status', 'Meeting Link']
      ];
      
      dateMeetings.forEach(meeting => {
        meetingsData.push([
          meeting.student.student_name,
          meeting.student.class_name,
          meeting.student.age,
          meeting.student.instructor_name,
          meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1),
          meeting.meetingLink
        ]);
      });
      
      const meetingSheet = utils.aoa_to_sheet(meetingsData);
      utils.book_append_sheet(workbook, meetingSheet, formattedDate);
    }
  });
  
  writeFile(workbook, 'meeting_schedule.xlsx');
};
