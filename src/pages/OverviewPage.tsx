import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Meeting, DailySummary } from '../types';
import { getMeetingStatsByDateAndClass } from '../utils/calendarUtils';
import { exportToExcel } from '../utils/excelUtils';
import '../styles/OverviewPage.scss';

interface OverviewPageProps {
}

const OverviewPage = ({}: OverviewPageProps): JSX.Element => {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [summaries, setSummaries] = useState<Record<string, DailySummary>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadData = () => {
      try {
        const storedMeetings = sessionStorage.getItem('meetings');
        const storedDates = sessionStorage.getItem('selectedDates');
        
        if (storedMeetings && storedDates) {
          const parsedMeetings: Meeting[] = JSON.parse(storedMeetings);
          const parsedDates: string[] = JSON.parse(storedDates);
          
          setMeetings(parsedMeetings);
          setSelectedDates(parsedDates.map(dateStr => new Date(dateStr)));
          
          const dateObjects = parsedDates.map(dateStr => new Date(dateStr));
          const meetingStats = getMeetingStatsByDateAndClass(parsedMeetings, dateObjects);
          
          const dailySummaries: Record<string, DailySummary> = {};
          
          Object.entries(meetingStats).forEach(([dateStr, stats]) => {
            const classSummaries: Record<string, { className: string, meetingCount: number, students: string[] }> = {};
            
            Object.entries(stats.classes).forEach(([className, count]) => {
              const studentsInClass = parsedMeetings
                .filter(m => m.date === dateStr && m.student.class_name === className)
                .map(m => m.student.student_name);
              
              classSummaries[className] = {
                className,
                meetingCount: count,
                students: studentsInClass
              };
            });
            
            dailySummaries[dateStr] = {
              date: dateStr,
              totalMeetings: stats.total,
              present: stats.stats.present,
              absent: stats.stats.absent,
              late: stats.stats.late,
              scheduled: stats.stats.scheduled,
              classSummaries
            };
          });
          
          setSummaries(dailySummaries);
        }
      } catch (error) {
        console.error("Error loading data from session storage:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleExportToExcel = () => {
    try {
      exportToExcel(meetings, selectedDates, summaries);
    } catch (error) {
      console.error("Error exporting to Excel:", error);
      alert("An error occurred while exporting to Excel. Please try again.");
    }
  };

  if (isLoading) {
    return React.createElement("div", { className: "overview-page" }, "Loading overview data...");
  }

  if (Object.keys(summaries).length === 0) {
    return React.createElement(
      "div", 
      { className: "overview-page empty-state" },
      [
        React.createElement("h2", { key: "title" }, "No meeting data available"),
        React.createElement("p", { key: "message" }, "Please generate a meeting schedule from the Calendar page first.")
      ]
    );
  }

  return React.createElement(
    "div", 
    { className: "overview-page" },
    [
      // Header section
      React.createElement("div", { className: "overview-header", key: "header" }, [
        React.createElement("h2", { key: "title" }, "Meeting Schedule Overview"),
        React.createElement("button", { 
          className: "btn btn-primary export-btn",
          onClick: handleExportToExcel,
          key: "export-btn"
        }, "Export to Excel")
      ]),

      // Overall summary section
      React.createElement("div", { className: "overall-summary", key: "overall-summary" }, [
        React.createElement("h3", { key: "summary-title" }, "Overall Summary"),
        React.createElement("div", { className: "summary-cards", key: "summary-cards" }, [
          React.createElement("div", { className: "summary-card", key: "dates-card" }, [
            React.createElement("h4", { key: "dates-title" }, "Total Dates"),
            React.createElement("p", { key: "dates-count" }, Object.keys(summaries).length)
          ]),
          React.createElement("div", { className: "summary-card", key: "meetings-card" }, [
            React.createElement("h4", { key: "meetings-title" }, "Total Meetings"),
            React.createElement("p", { key: "meetings-count" }, meetings.length)
          ]),
          React.createElement("div", { className: "summary-card present", key: "present-card" }, [
            React.createElement("h4", { key: "present-title" }, "Present"),
            React.createElement("p", { key: "present-count" }, meetings.filter(m => m.status === 'present').length)
          ]),
          React.createElement("div", { className: "summary-card absent", key: "absent-card" }, [
            React.createElement("h4", { key: "absent-title" }, "Absent"),
            React.createElement("p", { key: "absent-count" }, meetings.filter(m => m.status === 'absent').length)
          ]),
          React.createElement("div", { className: "summary-card late", key: "late-card" }, [
            React.createElement("h4", { key: "late-title" }, "Late"),
            React.createElement("p", { key: "late-count" }, meetings.filter(m => m.status === 'late').length)
          ]),
          React.createElement("div", { className: "summary-card scheduled", key: "scheduled-card" }, [
            React.createElement("h4", { key: "scheduled-title" }, "Scheduled"),
            React.createElement("p", { key: "scheduled-count" }, meetings.filter(m => m.status === 'scheduled').length)
          ])
        ])
      ]),

      // Daily summaries section
      React.createElement("div", { className: "date-summaries", key: "date-summaries" }, [
        React.createElement("h3", { key: "daily-title" }, "Daily Summaries"),
        ...Object.entries(summaries).map(([dateStr, summary]) =>
          React.createElement("div", { key: dateStr, className: "date-summary-card" }, [
            React.createElement("div", { className: "date-header", key: `header-${dateStr}` }, [
              React.createElement("h4", { key: `date-${dateStr}` }, format(new Date(dateStr), 'MMMM d, yyyy')),
              React.createElement("div", { className: "date-stats", key: `stats-${dateStr}` }, [
                React.createElement("span", { className: "total", key: "total" }, `${summary.totalMeetings} meetings`),
                React.createElement("span", { className: "status present", key: "present" }, `${summary.present} present`),
                React.createElement("span", { className: "status absent", key: "absent" }, `${summary.absent} absent`),
                React.createElement("span", { className: "status late", key: "late" }, `${summary.late} late`),
                React.createElement("span", { className: "status scheduled", key: "scheduled" }, `${summary.scheduled} scheduled`)
              ])
            ]),
            
            React.createElement("h5", { key: `classes-title-${dateStr}` }, "Classes"),
            React.createElement("div", { className: "class-summary-list", key: `class-list-${dateStr}` },
              Object.values(summary.classSummaries).map((classSummary) =>
                React.createElement("div", { key: classSummary.className, className: "class-summary-item" }, [
                  React.createElement("span", { className: "class-name", key: `name-${classSummary.className}` }, classSummary.className),
                  React.createElement("span", { className: "meeting-count", key: `count-${classSummary.className}` }, `${classSummary.meetingCount} meetings`)
                ])
              )
            )
          ])
        )
      ])
    ]
  );
};

export default OverviewPage;
