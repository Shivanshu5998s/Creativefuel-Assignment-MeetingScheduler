import React, { useState } from 'react';
import '../styles/Filters.scss';

interface FiltersProps {
  classes: string[];
  statuses: string[];
  onFilterChange: (filters: {
    class: string;
    status: string;
    searchTerm: string;
  }) => void;
}

const Filters = ({ classes, statuses, onFilterChange }: FiltersProps): JSX.Element => {
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleClassChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedClass(e.target.value);
    onFilterChange({
      class: e.target.value,
      status: selectedStatus,
      searchTerm,
    });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedStatus(e.target.value);
    onFilterChange({
      class: selectedClass,
      status: e.target.value,
      searchTerm,
    });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    onFilterChange({
      class: selectedClass,
      status: selectedStatus,
      searchTerm: e.target.value,
    });
  };

  const clearFilters = () => {
    setSelectedClass('');
    setSelectedStatus('');
    setSearchTerm('');
    onFilterChange({
      class: '',
      status: '',
      searchTerm: '',
    });
  };

  return React.createElement(
    "div", { className: "filters-container" },
    [
      React.createElement("h3", { key: "title" }, "Filter Meetings"),
      React.createElement("div", { className: "filters", key: "filters" }, [
        // Class filter group
        React.createElement("div", { className: "filter-group", key: "class-group" }, [
          React.createElement("label", { htmlFor: "class-filter", key: "class-label" }, "Class"),
          React.createElement(
            "select",
            {
              id: "class-filter",
              value: selectedClass,
              onChange: handleClassChange,
              key: "class-select"
            },
            [
              React.createElement("option", { value: "", key: "all-classes" }, "All Classes"),
              ...classes.map((className) => 
                React.createElement("option", { key: className, value: className }, className)
              )
            ]
          )
        ]),

        // Status filter group
        React.createElement("div", { className: "filter-group", key: "status-group" }, [
          React.createElement("label", { htmlFor: "status-filter", key: "status-label" }, "Status"),
          React.createElement(
            "select",
            {
              id: "status-filter",
              value: selectedStatus,
              onChange: handleStatusChange,
              key: "status-select"
            },
            [
              React.createElement("option", { value: "", key: "all-statuses" }, "All Statuses"),
              ...statuses.map((status) => 
                React.createElement(
                  "option", 
                  { key: status, value: status },
                  status.charAt(0).toUpperCase() + status.slice(1)
                )
              )
            ]
          )
        ]),

        // Search filter group
        React.createElement("div", { className: "filter-group", key: "search-group" }, [
          React.createElement("label", { htmlFor: "search-filter", key: "search-label" }, "Search by Name"),
          React.createElement("input", {
            id: "search-filter",
            type: "text",
            placeholder: "Search students...",
            value: searchTerm,
            onChange: handleSearchChange,
            key: "search-input"
          })
        ]),

        // Clear filters button
        React.createElement(
          "button",
          { className: "clear-filters-btn", onClick: clearFilters, key: "clear-btn" },
          "Clear Filters"
        )
      ])
    ]
  );
};

export default Filters;
