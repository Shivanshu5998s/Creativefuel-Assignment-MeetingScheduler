import React, { useState, useEffect } from 'react';
import Calendar from '../components/Calendar';
import MeetingDetails from '../components/MeetingDetails';
import { Meeting } from '../types';
import ApiService from '../services/apiService';
import '../styles/CalendarPage.scss';

const CalendarPage = (): JSX.Element => {
  // Create a navigation function that works with direct DOM navigation
  const navigate = (path: string) => { window.location.href = path; };
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [scheduleGenerated, setScheduleGenerated] = useState<boolean>(false);
  
  useEffect(() => {
    const storedMeetings = sessionStorage.getItem('meetings');
    const storedDates = sessionStorage.getItem('selectedDates');
    
    if (storedMeetings && storedDates) {
      try {
        const parsedMeetings = JSON.parse(storedMeetings);
        const parsedDates = JSON.parse(storedDates).map((dateStr: string) => new Date(dateStr));
        
        setMeetings(parsedMeetings);
        setSelectedDates(parsedDates);
        setScheduleGenerated(true);
      } catch (error) {
        console.error('Error parsing stored data:', error);
      }
    }
  }, []);

  const handleDateSelect = (date: Date) => {
    setSelectedDates(prev => {
      const isSelected = prev.some(d => 
        d.getDate() === date.getDate() && 
        d.getMonth() === date.getMonth() && 
        d.getFullYear() === date.getFullYear()
      );

      if (isSelected) {
        return prev.filter(d => 
          !(d.getDate() === date.getDate() && 
            d.getMonth() === date.getMonth() && 
            d.getFullYear() === date.getFullYear())
        );
      } else {
        return [...prev, date];
      }
    });
  };

  const handleChangeMonth = (date: Date) => {
    setCurrentDate(date);
  };

  const generateSchedule = async () => {
    if (selectedDates.length === 0) {
      alert('Please select at least one date to schedule meetings.');
      return;
    }

    setIsLoading(true);
    
    try {
      const scheduledMeetings = await ApiService.scheduleMeetings(selectedDates);
      setMeetings(scheduledMeetings);
      setScheduleGenerated(true);
      
      sessionStorage.setItem('meetings', JSON.stringify(scheduledMeetings));
      sessionStorage.setItem('selectedDates', JSON.stringify(selectedDates.map(date => date.toISOString())));
    } catch (error) {
      console.error('Error generating schedule:', error);
      alert('An error occurred while generating the schedule. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearSelections = () => {
    setSelectedDates([]);
    setMeetings([]);
    setScheduleGenerated(false);
    
    sessionStorage.removeItem('meetings');
    sessionStorage.removeItem('selectedDates');
  };
  
  const viewOverview = () => {
    navigate('/overview');
  };

  return React.createElement(
    "div", 
    { className: "calendar-page" },
    [
      React.createElement("div", { className: "calendar-section", key: "calendar-section" }, [
        React.createElement("div", { className: "calendar-actions", key: "calendar-actions" }, [
          React.createElement("h2", { key: "title" }, "Meeting Calendar"),
          React.createElement("div", { className: "action-buttons", key: "action-buttons" },
            selectedDates.length > 0 
              ? [
                  React.createElement("button", { 
                    className: "btn btn-primary", 
                    onClick: generateSchedule, 
                    disabled: isLoading,
                    key: "generate-btn"
                  }, isLoading ? 'Generating...' : 'Generate Schedule'),
                  React.createElement("button", { 
                    className: "btn btn-danger", 
                    onClick: clearSelections,
                    key: "clear-btn"
                  }, "Clear Selection")
                ]
              : null,
            scheduleGenerated 
              ? React.createElement("button", {
                  className: "btn btn-secondary",
                  onClick: viewOverview,
                  key: "overview-btn"
                }, "View Overview")
              : null
          )
        ]),

        React.createElement("div", { className: "selection-summary", key: "selection-summary" },
          selectedDates.length > 0 
            ? React.createElement("p", { key: "selection-text" }, [
                React.createElement("strong", { key: "count" }, selectedDates.length),
                ` ${selectedDates.length === 1 ? 'date' : 'dates'} selected`
              ])
            : null
        ),

        React.createElement(Calendar, {
          currentDate: currentDate,
          selectedDates: selectedDates,
          meetings: meetings,
          onDateSelect: handleDateSelect,
          onChangeMonth: handleChangeMonth,
          key: "calendar"
        })
      ]),

      scheduleGenerated 
        ? React.createElement(MeetingDetails, { 
            selectedDates: selectedDates,
            meetings: meetings,
            key: "meeting-details"
          })
        : null
    ]
  );
};

export default CalendarPage;
