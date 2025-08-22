import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Meeting, ClassSummary } from '../types';
import { groupMeetingsByClass } from '../utils/calendarUtils';
import '../styles/MeetingDetails.scss';
import Filters from './Filters';

interface MeetingDetailsProps {
  selectedDates: Date[];
  meetings: Meeting[];
}

const MeetingDetails = ({ selectedDates, meetings }: MeetingDetailsProps): JSX.Element => {
  const [selectedDate, setSelectedDate] = useState<string>(
    selectedDates.length > 0 ? format(selectedDates[0], 'yyyy-MM-dd') : ''
  );
  const [filteredMeetings, setFilteredMeetings] = useState<Meeting[]>([]);
  const [uniqueClasses, setUniqueClasses] = useState<string[]>([]);
  const [uniqueStatuses, setUniqueStatuses] = useState<string[]>([]);

  const dateFilteredMeetings = meetings.filter(meeting => meeting.date === selectedDate);
  
  const meetingsByClass = groupMeetingsByClass(dateFilteredMeetings);
  
  const classSummaries: ClassSummary[] = Object.entries(meetingsByClass).map(([className, meetings]) => ({
    className,
    meetingCount: meetings.length,
    students: meetings.map(meeting => meeting.student.student_name)
  }));
  
  const stats = {
    present: 0,
    absent: 0,
    late: 0,
    scheduled: 0,
  };
  
  dateFilteredMeetings.forEach(meeting => {
    if (meeting.status in stats) {
      stats[meeting.status as keyof typeof stats]++;
    }
  });
  
  useEffect(() => {
    setFilteredMeetings(dateFilteredMeetings);
    
    const classes = Array.from(new Set(dateFilteredMeetings.map(m => m.student.class_name)));
    setUniqueClasses(classes);
    
    const statuses = Array.from(new Set(dateFilteredMeetings.map(m => m.status)));
    setUniqueStatuses(statuses);
  }, [dateFilteredMeetings]);

  const handleFilterChange = (filters: { class: string; status: string; searchTerm: string }) => {
    let filtered = [...dateFilteredMeetings];

    if (filters.class) {
      filtered = filtered.filter(meeting => meeting.student.class_name === filters.class);
    }

    if (filters.status) {
      filtered = filtered.filter(meeting => meeting.status === filters.status);
    }

    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(meeting => 
        meeting.student.student_name.toLowerCase().includes(searchLower)
      );
    }

    setFilteredMeetings(filtered);
  };

  const selectedDateObj = selectedDate ? new Date(selectedDate) : new Date();
  const totalMeetings = dateFilteredMeetings.length;
  
  return React.createElement(
    "div", 
    { className: "meeting-details" },
    [
      React.createElement("h2", { key: "title" }, `Meetings for ${format(selectedDateObj, 'MMMM d, yyyy')}`),
      
      React.createElement("div", { className: "stats-container", key: "stats" }, [
        // Meeting stats
        React.createElement("div", { className: "meeting-stats", key: "meeting-stats" }, [
          React.createElement("div", { className: "stat-item", key: "total" }, [
            React.createElement("span", { className: "stat-label", key: "total-label" }, "Total:"),
            React.createElement("span", { className: "stat-value", key: "total-value" }, totalMeetings)
          ]),
          React.createElement("div", { className: "stat-item", key: "present" }, [
            React.createElement("span", { className: "stat-label", key: "present-label" }, "Present:"),
            React.createElement("span", { className: "stat-value", key: "present-value" }, stats.present)
          ]),
          React.createElement("div", { className: "stat-item", key: "absent" }, [
            React.createElement("span", { className: "stat-label", key: "absent-label" }, "Absent:"),
            React.createElement("span", { className: "stat-value", key: "absent-value" }, stats.absent)
          ]),
          React.createElement("div", { className: "stat-item", key: "late" }, [
            React.createElement("span", { className: "stat-label", key: "late-label" }, "Late:"),
            React.createElement("span", { className: "stat-value", key: "late-value" }, stats.late)
          ]),
          React.createElement("div", { className: "stat-item", key: "scheduled" }, [
            React.createElement("span", { className: "stat-label", key: "scheduled-label" }, "Scheduled:"),
            React.createElement("span", { className: "stat-value", key: "scheduled-value" }, stats.scheduled)
          ])
        ]),
        
        // Class breakdown
        React.createElement("div", { className: "class-breakdown", key: "class-breakdown" }, [
          React.createElement("h3", { key: "breakdown-title" }, "Class Breakdown:"),
          React.createElement("div", { className: "class-list", key: "class-list" },
            classSummaries.map((cls) => 
              React.createElement("div", { key: cls.className, className: "class-item" }, [
                React.createElement("span", { className: "class-name", key: `${cls.className}-name` }, `${cls.className}:`),
                React.createElement("span", { className: "meeting-count", key: `${cls.className}-count` }, cls.meetingCount)
              ])
            )
          )
        ])
      ]),

      // Filters component
      React.createElement(Filters, {
        classes: uniqueClasses,
        statuses: uniqueStatuses,
        onFilterChange: handleFilterChange,
        key: "filters"
      }),

      // Meeting list section
      React.createElement("h3", { key: "meeting-list-title" }, [
        "Meeting List ",
        filteredMeetings.length !== dateFilteredMeetings.length ?
          `(Showing ${filteredMeetings.length} of ${dateFilteredMeetings.length})` : ''
      ]),
      
      React.createElement("div", { className: "meeting-list", key: "meeting-list" },
        filteredMeetings.length > 0 ?
          filteredMeetings.map((meeting, index) =>
            React.createElement("div", { key: index, className: `meeting-item status-${meeting.status}` }, [
              React.createElement("div", { className: "meeting-main-info", key: "main-info" }, [
                React.createElement("div", { className: "student-info", key: "student-info" }, [
                  React.createElement("span", { className: "student-name", key: "name" }, meeting.student.student_name),
                  React.createElement("span", { className: "class-badge", key: "class" }, meeting.student.class_name),
                  React.createElement("span", { className: "age-badge", key: "age" }, `Age: ${meeting.student.age}`)
                ]),
                React.createElement("div", { className: "meeting-meta", key: "meeting-meta" }, [
                  React.createElement("span", { className: "instructor", key: "instructor" }, `Instructor: ${meeting.student.instructor_name}`),
                  React.createElement("span", { className: `status status-${meeting.status}`, key: "status" },
                    meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)
                  )
                ])
              ]),
              React.createElement("div", { className: "meeting-link", key: "meeting-link" },
                React.createElement("a", { 
                  href: meeting.meetingLink, 
                  target: "_blank", 
                  rel: "noopener noreferrer",
                  key: "link"
                }, "Join Meeting")
              )
            ])
          ) : React.createElement("p", { className: "no-meetings", key: "no-meetings" }, "No meetings match the current filters.")
      )
    ]
  );
};


export default MeetingDetails;
