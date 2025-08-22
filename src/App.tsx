import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CalendarPage from './pages/CalendarPage';
import OverviewPage from './pages/OverviewPage';
import Header from './components/Header';
import './styles/App.scss';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<CalendarPage />} />
            <Route path="/overview" element={<OverviewPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
