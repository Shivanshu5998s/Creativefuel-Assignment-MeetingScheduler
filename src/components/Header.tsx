import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Header.scss';

const Header = (): JSX.Element => {
  const location = useLocation();
  
  return React.createElement("header", { className: "header" }, 
    React.createElement("div", { className: "header-content" }, [
      React.createElement("h1", { className: "header-title", key: "title" }, "Meeting Scheduler"),
      React.createElement("nav", { className: "header-nav", key: "nav" }, [
        React.createElement(Link, {
          to: "/",
          className: `header-nav-item ${location.pathname === '/' ? 'active' : ''}`,
          key: "calendar"
        }, "Calendar"),
        React.createElement(Link, {
          to: "/overview",
          className: `header-nav-item ${location.pathname === '/overview' ? 'active' : ''}`,
          key: "overview"
        }, "Overview")
      ])
    ])
  );
}

export default Header;
