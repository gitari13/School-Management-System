import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';

const Navbar = () => (
    <nav className="navbar">
        <div className="navbar-logo">
            <Link to="/">School Management System</Link>
        </div>
        <ul className="navbar-links">
            <li>
                <Link to="/students">Students</Link>
            </li>
            <li>
                <Link to="/teachers">Teachers</Link>
            </li>
            <li>
                <Link to="/classes">Classes</Link>
            </li>
            <li>
                <Link to="/attendance">Attendance</Link>
            </li>
            <li>
                <Link to="/reports">Reports</Link>
            </li>
            <li>
                <Link to="/settings">Settings</Link>
            </li>
        </ul>
    </nav>
);

export default Navbar;