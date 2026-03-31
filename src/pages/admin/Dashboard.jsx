// src/pages/Dashboard.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getIssues, getCategories, reportIssue, updateIssueStatus } from '../../services/api';

// Import images
import buildingImg from '../../assets/building.png';
import potholeImg from '../../assets/pothole.png';
import streetlightImg from '../../assets/streetlight.png';
import binsImg from '../../assets/bins.png';
import mapImg from '../../assets/map.png';

// Icons
const IconLocation = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const IconChevronDown = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);

const IconDashboard = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
);

const IconReports = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

const IconAnalytics = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

const IconSettings = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const IconLogout = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="16" height="16">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);

const IconBuilding = () => (
    <svg fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zm0 6l-5.5-2.75L12 2.5l5.5 2.75L12 8zm8 3.5l-2-1v5.75L12 19 6 16.25v-5.75l-2 1v6.5L12 22l8-4v-6.5z" />
    </svg>
);

const IconFilter = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
);

const IconSort = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h10M4 18h4" />
    </svg>
);

const IconCheck = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

function Dashboard() {
    const navigate = useNavigate();

    // State
    const [issues, setIssues] = useState([]);
    const [categories, setCategories] = useState([]);

    // Form State
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [categoryId, setCategoryId] = useState('');

    const fetchDashboardData = async () => {
        try {
            const issuesData = await getIssues();
            const categoriesData = await getCategories();
            setIssues(issuesData);
            setCategories(categoriesData);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const handleSubmitIssue = async () => {
        if (!description || !location || !categoryId) return;
        try {
            await reportIssue({
                description,
                location,
                user_id: 1,
                category_id: categoryId,
            });
            setDescription('');
            setLocation('');
            setCategoryId('');
            fetchDashboardData(); // Refresh list
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdateStatus = async (issueId, status) => {
        try {
            await updateIssueStatus(issueId, status);
            setIssues(issues.map(issue =>
                issue.issue_id === issueId ? { ...issue, status } : issue
            ));
        } catch (error) {
            console.error(error);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    // UI Helpers
    const getImageForCategory = (categoryName) => {
        const name = categoryName?.toLowerCase() || '';
        if (name.includes('streetlight') || name.includes('light')) return streetlightImg;
        if (name.includes('waste') || name.includes('bin')) return binsImg;
        return potholeImg;
    };

    const getStatusTagClass = (status) => {
        const stat = status?.toLowerCase() || '';
        if (stat === 'resolved') return 'tag-resolved';
        if (stat === 'in progress') return 'tag-inprogress';
        return 'tag-pending';
    };

    const getCategoryColor = (categoryName) => {
        const name = categoryName?.toLowerCase() || '';
        if (name.includes('light')) return '#c2410c';
        if (name.includes('waste') || name.includes('bin')) return '#0e7490';
        return undefined; // Default
    };

    return (
        <div className="app-container">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="logo-area">
                    <div className="logo-icon">
                        <IconBuilding />
                    </div>
                    <div className="logo-text">
                        <span className="logo-title">Civic Integrity</span>
                        <span className="logo-subtitle">City Official Portal</span>
                    </div>
                </div>

                <nav className="nav-menu">
                    <div className="nav-item active" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
                        <IconDashboard /> Dashboard
                    </div>
                    <div className="nav-item" onClick={() => navigate('/reports')} style={{ cursor: 'pointer' }}>
                        <IconReports /> Reports
                    </div>
                    <div className="nav-item" onClick={() => navigate('/analytics')} style={{ cursor: 'pointer' }}>
                        <IconAnalytics /> Analytics
                    </div>
                    <div className="nav-item" onClick={() => navigate('/settings')} style={{ cursor: 'pointer' }}>
                        <IconSettings /> Settings
                    </div>
                </nav>

                <div className="action-card">
                    <p>Need to document a new finding?</p>
                    <button className="btn-primary" onClick={() => navigate('/reports')}>New Report</button>
                </div>
            </aside>

            {/* Main Container */}
            <main className="main-content">
                {/* Header */}
                <header className="top-header">
                    <div className="header-left">
                        <span className="header-title">Civic Dashboard</span>
                        <span className="header-user">Welcome, Alex</span>
                    </div>
                    <div className="header-right">
                        <span className="header-link active">Dashboard</span>
                        <span className="header-link">Analytics</span>
                        <button className="logout-btn" onClick={handleLogout}>
                            <IconLogout /> Logout
                        </button>
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="dashboard-content">

                    {/* Top Widgets Grid */}
                    <section className="top-widgets">

                        {/* Submit Issue */}
                        <div className="widget-card submit-issue-card">
                            <h2>Submit New Issue</h2>
                            <p>Identify and document civic infrastructure needs.</p>

                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-textarea"
                                    placeholder="Describe the issue in detail..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                ></textarea>
                            </div>

                            <div className="form-row">
                                <div>
                                    <label className="form-label">Location</label>
                                    <div className="form-input-with-icon">
                                        <IconLocation />
                                        <input
                                            type="text"
                                            className="form-input"
                                            placeholder="e.g. 5th Ave"
                                            value={location}
                                            onChange={(e) => setLocation(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="form-label">Category</label>
                                    <div className="form-input-with-icon" style={{ position: 'relative' }}>
                                        <select
                                            className="form-select"
                                            style={{ appearance: 'none' }}
                                            value={categoryId}
                                            onChange={(e) => setCategoryId(e.target.value)}
                                        >
                                            <option value="" disabled>Select Category</option>
                                            {categories.map((cat, index) => (
                                                <option key={cat.id || cat.category_id || index} value={cat.id || cat.category_id || cat}>
                                                    {cat.name || cat.category_name || cat.title || cat.category || cat}
                                                </option>
                                            ))}
                                        </select>
                                        <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#6b7280' }}>
                                            <IconChevronDown />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                className="btn-primary"
                                style={{ padding: '14px', fontSize: '14px' }}
                                onClick={handleSubmitIssue}
                            >
                                Submit Issue
                            </button>
                        </div>

                        {/* Coverage Card */}
                        <div className="coverage-card">
                            <h3>City Coverage</h3>
                            <div className="coverage-pct">84%</div>
                            <div className="coverage-desc">Infrastructure maintenance efficiency</div>

                            <div className="coverage-bar">
                                <div className="coverage-bar-inner"></div>
                            </div>

                            {/* Decorative globe bg element */}
                            <svg className="coverage-bg-icon" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                            </svg>
                        </div>

                        {/* Active Operations Card */}
                        <div className="operations-card">
                            <img src={buildingImg} alt="Active Operations" className="operations-img" />
                            <div className="operations-overlay">
                                <div className="operations-title">Active Operations</div>
                                <div className="operations-subtitle">District 4 Redevelopment</div>
                            </div>
                        </div>
                    </section>

                    {/* Active Civic Pulse Section */}
                    <section className="civic-pulse">
                        <div className="section-header">
                            <div className="section-title">
                                <h2>Active Civic Pulse</h2>
                                <p>Real-time status of reported community issues.</p>
                            </div>
                            <div className="filter-actions">
                                <button className="icon-btn"><IconFilter /></button>
                                <button className="icon-btn"><IconSort /></button>
                            </div>
                        </div>

                        <div className="pulse-grid">
                            {issues.map(issue => (
                                <div className="pulse-card" key={issue.issue_id}>
                                    <div className="pulse-img-container">
                                        <img src={getImageForCategory(issue.category)} alt={issue.category} className="pulse-img" />
                                        <span className={`pulse-tag ${getStatusTagClass(issue.status)}`}>{issue.status}</span>
                                    </div>
                                    <div className="pulse-content">
                                        <div className="pulse-meta">
                                            <span className="pulse-cat" style={{ color: getCategoryColor(issue.category) }}>
                                                {issue.category}
                                            </span>
                                        </div>
                                        <div className="pulse-title">{issue.description}</div>
                                        <div className="pulse-location" style={{ display: 'flex', alignItems: 'center' }}>
                                            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: '14px', height: '14px', marginRight: '6px' }}>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            {issue.location}
                                        </div>
                                        <div className="pulse-actions">
                                            {issue.status === 'Resolved' ? (
                                                <button className="btn-completed"><IconCheck /> Task Completed</button>
                                            ) : (
                                                <>
                                                    <button
                                                        className={`btn-status ${issue.status === 'In Progress' ? 'active' : ''}`}
                                                        onClick={() => handleUpdateStatus(issue.issue_id, 'In Progress')}
                                                    >
                                                        In Progress
                                                    </button>
                                                    <button
                                                        className="btn-status"
                                                        onClick={() => handleUpdateStatus(issue.issue_id, 'Resolved')}
                                                    >
                                                        Resolved
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </section>

                    {/* Geographic Insights */}
                    <section className="insights-card">
                        <div className="insights-header">
                            <div className="insights-title">
                                <h2>Geographic Insights</h2>
                                <p>Visualizing reports across the metropolitan area.</p>
                            </div>
                            <button className="btn-expand">Expand Full Map</button>
                        </div>

                        <div className="map-container">
                            <img src={mapImg} alt="City Map" className="map-img" />
                        </div>
                    </section>

                </div>
            </main>
        </div>
    );
}

export default Dashboard;
