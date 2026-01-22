import React from 'react';
import { FaUser, FaInbox, FaCalendarDay, FaCalendarAlt, FaLayerGroup, FaCheckSquare } from 'react-icons/fa';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay, isToday } from 'date-fns';
import '../../styles/layout.css';

const Sidebar = ({ currentFilter, onFilterChange }) => {
    const currentDate = new Date();
    const currentMonth = format(currentDate, 'MMMM yyyy');

    // Simple calendar generation
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
    const startDay = getDay(monthStart); // 0 = Sunday

    // Padding days for grid
    const paddingDays = Array(startDay === 0 ? 6 : startDay - 1).fill(null); // Adjust for Monday start if needed

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="profile-icon">
                    <FaUser />
                </div>
                <button className="profile-btn">Profile</button>
            </div>

            <div className="calendar-widget">
                <div className="calendar-header">
                    <span>{currentMonth}</span>
                    <div className="calendar-nav">
                        {/* Icons normally here, skipping for simplicity */}
                    </div>
                </div>
                <div className="calendar-grid">
                    <span className="cal-day-name">M</span>
                    <span className="cal-day-name">T</span>
                    <span className="cal-day-name">W</span>
                    <span className="cal-day-name">T</span>
                    <span className="cal-day-name">F</span>
                    <span className="cal-day-name">S</span>
                    <span className="cal-day-name">S</span>

                    {paddingDays.map((_, i) => (
                        <span key={`pad-${i}`} className="cal-day pad"></span>
                    ))}

                    {daysInMonth.map((day) => (
                        <span
                            key={day.toString()}
                            className={`cal-day ${isSameDay(day, currentDate) ? 'active' : ''}`}
                        >
                            {format(day, 'd')}
                        </span>
                    ))}
                </div>
            </div>

            <nav className="sidebar-nav">
                <button
                    className={`nav-item ${currentFilter === 'all' ? 'active' : ''}`}
                    onClick={() => onFilterChange('all')}
                >
                    <span className="nav-icon"><FaInbox /></span>
                    <span className="nav-label">Inbox</span>
                    {/* <span className="nav-badge">6</span> */}
                </button>

                <button
                    className={`nav-item ${currentFilter === 'today' ? 'active' : ''}`}
                    onClick={() => onFilterChange('today')}
                >
                    <span className="nav-icon"><FaCalendarDay /></span>
                    <span className="nav-label">Today</span>
                </button>

                <button
                    className={`nav-item ${currentFilter === 'upcoming' ? 'active' : ''}`}
                    onClick={() => onFilterChange('upcoming')}
                >
                    <span className="nav-icon"><FaCalendarAlt /></span>
                    <span className="nav-label">Upcoming</span>
                </button>

                <div className="nav-divider"></div>

                <button
                    className={`nav-item ${currentFilter === 'projects' ? 'active' : ''}`}
                    onClick={() => onFilterChange('projects')}
                >
                    <span className="nav-icon"><FaLayerGroup /></span>
                    <span className="nav-label">Projects</span>
                </button>
            </nav>
        </aside>
    );
};

export default Sidebar;
