# Meeting Scheduler

A dynamic React-based meeting scheduler application for organizing and managing meetings with prioritization based on student age and balanced class distribution.

## Features

- **Dynamic Calendar UI**: Select multiple dates for scheduling meetings
- **Age-based Prioritization**: Older students are scheduled first
- **Balanced Class Distribution**: Classes are distributed evenly across selected dates
- **Meeting Overview**: Summary of meetings with attendance statistics
- **Class-wise Breakdown**: View meetings grouped by class
- **Filtering**: Filter meetings by class, status, or search by student name
- **Excel Export**: Export schedule data to Excel with detailed sheets

## Tech Stack

- **React**: Frontend library
- **TypeScript**: Type safety
- **React Router**: Navigation between views
- **date-fns**: Date manipulation
- **SheetJS**: Excel export functionality
- **SCSS**: Styling with preprocessor

## Project Structure

```
meeting-scheduler/
├── src/
│   ├── assets/         # Static assets
│   ├── components/     # Reusable UI components
│   │   ├── Calendar.tsx
│   │   ├── Filters.tsx
│   │   ├── Header.tsx
│   │   └── MeetingDetails.tsx
│   ├── pages/          # Page components
│   │   ├── CalendarPage.tsx
│   │   └── OverviewPage.tsx
│   ├── services/       # API and data services
│   │   └── apiService.ts
│   ├── styles/         # SCSS style files
│   │   ├── App.scss
│   │   ├── Calendar.scss
│   │   ├── Filters.scss
│   │   ├── Header.scss
│   │   ├── MeetingDetails.scss
│   │   └── index.scss
│   ├── types/          # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/          # Utility functions
│   │   ├── calendarUtils.ts
│   │   └── excelUtils.ts
│   ├── App.tsx         # Main App component
│   └── index.tsx       # Entry point
├── package.json        # Dependencies and scripts
└── tsconfig.json       # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/meeting-scheduler.git
   cd meeting-scheduler
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the development server
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Usage Guide

### Calendar Page

1. **Select Dates**: Click on any date to select/deselect it for scheduling meetings.
2. **Generate Schedule**: Click "Generate Schedule" to create a meeting schedule for selected dates.
3. **View Meetings**: Click on a date with scheduled meetings to view details.
4. **Clear Selection**: Clear all selected dates with the "Clear Selection" button.

### Meeting Details

1. **Meeting Statistics**: View total meetings, attendance status counts.
2. **Class Breakdown**: See how meetings are distributed among classes.
3. **Filter Meetings**: Use filters to narrow down the meeting list by class, status, or student name.
4. **Meeting Links**: Access meeting links directly from the interface.

### Overview Page

1. **Overall Summary**: See total meetings and attendance statistics.
2. **Daily Breakdowns**: View meetings organized by date with class-wise distribution.
3. **Export to Excel**: Download an Excel file containing all meeting data with separate sheets for:
   - Overall summary
   - Class-wise breakdown
   - Daily meeting details

## Excel Export Format

The exported Excel file contains three types of sheets:

1. **Overview**: Shows daily totals and attendance statistics
2. **Class Summary**: Displays meetings per class per day
3. **Date-specific Sheets**: One sheet per date with detailed meeting information

## Development

### Adding New Features

1. Create components in the `components` directory
2. Add styles in the `styles` directory with matching names
3. Import and use components in page files

### Build for Production

```bash
npm run build
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.
