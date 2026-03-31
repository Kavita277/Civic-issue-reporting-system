// src/pages/Reports.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getIssues, updateIssueStatus } from '../../services/api';

// Reusable Icons
const IconBuilding = () => (
    <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
        <path d="M12 2L2 7l10 5 10-5-10-5zm0 6l-5.5-2.75L12 2.5l5.5 2.75L12 8zm8 3.5l-2-1v5.75L12 19 6 16.25v-5.75l-2 1v6.5L12 22l8-4v-6.5z" />
    </svg>
);
const IconDashboard = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
);
const IconReports = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);
const IconAnalytics = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);
const IconSettings = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
const IconSearch = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="#94a3b8" style={{ width: '18px', height: '18px' }}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);
const IconNotification = () => (
    <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '20px', height: '20px', color: '#64748b' }}>
        <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
    </svg>
);
const IconCheck = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
);
const IconLogout = () => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20" style={{ marginRight: '12px' }}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);
const IconSupport = () => (
    <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20" style={{ marginRight: '12px', color: '#64748b' }}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
    </svg>
);

const renderDate = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const month = d.toLocaleString('en-US', { month: 'short' });
    const day = d.getDate();
    const year = d.getFullYear();
    return (
        <div>
            <div>{month}</div>
            <div>{day},</div>
            <div>{year}</div>
        </div>
    );
};

function Reports() {
    const navigate = useNavigate();

    const [issues, setIssues] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All Categories');
    const [statusFilter, setStatusFilter] = useState('All Statuses');

    useEffect(() => {
        const fetchIssues = async () => {
            try {
                const data = await getIssues();
                if (data && data.length > 0) {
                    setIssues(data);
                } else {
                    throw new Error("Empty API Response");
                }
            } catch (error) {
                console.error("API failed fetching issues", error);
                setIssues([
                    {
                        issue_id: 4829,
                        description: "Broken Streetlight",
                        location: "North District",
                        status: "In Progress",
                        category: "Infrastructure",
                        date: "2023-10-12"
                    },
                    {
                        issue_id: 4831,
                        description: "Illegal Dumping",
                        location: "Greenbelt Area",
                        status: "Pending",
                        category: "Sanitation",
                        date: "2023-10-13"
                    },
                    {
                        issue_id: 4835,
                        description: "Water Main Break",
                        location: "Sector 5 (Central)",
                        status: "Resolved",
                        category: "Environment",
                        date: "2023-10-14"
                    }
                ]);
            }
        };

        fetchIssues();
    }, []);

    const filteredIssues = issues.filter(issue => {
        const matchesSearch =
            issue.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            issue.issue_id?.toString().includes(searchQuery.toLowerCase()) ||
            issue.location?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = categoryFilter === 'All Categories' || issue.category?.toLowerCase() === categoryFilter.toLowerCase();
        const matchesStatus = statusFilter === 'All Statuses' || issue.status?.toLowerCase() === statusFilter.toLowerCase();

        return matchesSearch && matchesCategory && matchesStatus;
    });

    const handleStatusUpdate = async (id, newStatus) => {
        setIssues(prev => prev.map(issue => issue.issue_id === id ? { ...issue, status: newStatus } : issue));

        try {
            await updateIssueStatus(id, newStatus);
        } catch (err) {
            console.error("API update failed, keeping local update", err);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const renderStatusPill = (status) => {
        const lowerStatus = status?.toLowerCase() || '';
        let bg = '#fee2e2', color = '#b91c1c'; // Pending
        if (lowerStatus === 'in progress') { bg = '#ffedd5'; color = '#c2410c'; }
        if (lowerStatus === 'resolved') { bg = '#dbeafe'; color = '#1d4ed8'; }

        return (
            <span style={{ backgroundColor: bg, color: color, fontSize: '10px', fontWeight: 'bold', padding: '4px 8px', borderRadius: '12px', textTransform: 'uppercase', display: 'inline-block' }}>
                {status}
            </span>
        );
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
                    <div className="nav-item" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
                        <IconDashboard /> Dashboard
                    </div>
                    <div className="nav-item active" style={{ cursor: 'pointer' }}>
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

                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', padding: '24px 0 0 0', borderTop: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>
                        <IconSupport /> Support
                    </div>
                    <div onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>
                        <IconLogout /> Logout
                    </div>
                </div>
            </aside>

            {/* Main Container */}
            <main className="main-content" style={{ backgroundColor: '#f8fafc', padding: '0', display: 'flex', flexDirection: 'column' }}>

                {/* Header Row */}
                <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 32px', borderBottom: '1px solid #e2e8f0', backgroundColor: 'white' }}>
                    <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f1f5f9', padding: '8px 16px', borderRadius: '24px', width: '400px' }}>
                        <IconSearch />
                        <input
                            type="text"
                            placeholder="Search issues, IDs, or locations..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            style={{ border: 'none', background: 'transparent', outline: 'none', marginLeft: '8px', width: '100%', fontSize: '14px', color: '#0f172a' }}
                        />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <IconNotification />
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', overflow: 'hidden', backgroundColor: '#cbd5e1' }}>
                            <img src="https://i.pravatar.cc/100?img=11" alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>
                </header>

                <div style={{ padding: '32px', flex: 1, overflowY: 'auto' }}>
                    <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 8px 0' }}>Civic Ledger</h1>
                    <p style={{ color: '#475569', fontSize: '15px', maxWidth: '800px', margin: '0 0 32px 0', lineHeight: '1.5' }}>
                        Review and manage transparency reports from across the municipal districts.<br />
                        Authenticated issues are processed through the administrative flow.
                    </p>

                    {/* Filters */}
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '8px 16px', backgroundColor: 'white' }}>
                            <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 'bold', marginRight: '8px', letterSpacing: '0.05em' }}>CATEGORY</span>
                            <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} style={{ border: 'none', outline: 'none', fontWeight: 'bold', color: '#0f172a', background: 'transparent', cursor: 'pointer', fontSize: '13px' }}>
                                <option>All Categories</option>
                                <option>Infrastructure</option>
                                <option>Sanitation</option>
                                <option>Environment</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '8px 16px', backgroundColor: 'white' }}>
                            <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 'bold', marginRight: '8px', letterSpacing: '0.05em' }}>STATUS</span>
                            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ border: 'none', outline: 'none', fontWeight: 'bold', color: '#0f172a', background: 'transparent', cursor: 'pointer', fontSize: '13px' }}>
                                <option>All Statuses</option>
                                <option>Pending</option>
                                <option>In Progress</option>
                                <option>Resolved</option>
                            </select>
                        </div>
                    </div>

                    {/* Table Card */}
                    <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                                    <th style={{ padding: '16px 24px', color: '#94a3b8', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.05em' }}>ISSUE ID</th>
                                    <th style={{ padding: '16px', color: '#94a3b8', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.05em' }}>DESCRIPTION</th>
                                    <th style={{ padding: '16px', color: '#94a3b8', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.05em' }}>CATEGORY</th>
                                    <th style={{ padding: '16px', color: '#94a3b8', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.05em' }}>LOCATION</th>
                                    <th style={{ padding: '16px', color: '#94a3b8', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.05em' }}>DATE</th>
                                    <th style={{ padding: '16px', color: '#94a3b8', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.05em' }}>STATUS</th>
                                    <th style={{ padding: '16px 24px', textAlign: 'right', color: '#94a3b8', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.05em' }}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredIssues.map((issue) => (
                                    <tr key={issue.issue_id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                        <td style={{ padding: '24px', verticalAlign: 'top' }}>
                                            <div style={{ color: '#1e3a8a', fontWeight: 'bold', fontSize: '13px' }}>#CI -</div>
                                            <div style={{ color: '#1e3a8a', fontWeight: 'bold', fontSize: '13px' }}>{issue.issue_id}</div>
                                        </td>
                                        <td style={{ padding: '24px 16px', verticalAlign: 'top', width: '180px' }}>
                                            <div style={{ fontWeight: 'bold', color: '#0f172a', fontSize: '14px', marginBottom: '4px' }}>{issue.description.split(' ')[0]}...</div>
                                            <div style={{ color: '#94a3b8', fontSize: '12px' }}>{issue.description.substring(8, 20) || 'Corner of...'}...</div>
                                        </td>
                                        <td style={{ padding: '24px 16px', verticalAlign: 'top' }}>
                                            <span style={{ backgroundColor: '#e2e8f0', color: '#64748b', fontSize: '10px', fontWeight: '700', padding: '4px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                                                {issue.category}
                                            </span>
                                        </td>
                                        <td style={{ padding: '24px 16px', verticalAlign: 'top', width: '160px' }}>
                                            <div style={{ display: 'flex', alignItems: 'flex-start', color: '#475569', fontSize: '13px' }}>
                                                {/* Adjusted to w-4 h-4 / 16px */}
                                                <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '16px', height: '16px', marginRight: '6px', flexShrink: 0, marginTop: '2px' }}>
                                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                                </svg>
                                                <span>{issue.location.split(' ').map((w, i) => i === 1 ? <React.Fragment key={i}>{w}<br /></React.Fragment> : <React.Fragment key={i}>{w} </React.Fragment>)}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '24px 16px', verticalAlign: 'top', color: '#475569', fontSize: '13px' }}>
                                            {renderDate(issue.date)}
                                        </td>
                                        <td style={{ padding: '24px 16px', verticalAlign: 'top' }}>
                                            {renderStatusPill(issue.status)}
                                        </td>
                                        <td style={{ padding: '24px', verticalAlign: 'top', textAlign: 'right' }}>
                                            {issue.status?.toLowerCase() === 'resolved' ? (
                                                <button style={{ backgroundColor: '#f1f5f9', color: '#0f172a', border: 'none', padding: '8px 12px', borderRadius: '6px', fontSize: '10px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px', marginLeft: 'auto' }}>
                                                    <IconCheck /> RESOLVED
                                                </button>
                                            ) : (
                                                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                    <button
                                                        onClick={() => handleStatusUpdate(issue.issue_id, 'In Progress')}
                                                        style={{ border: '1px solid #cbd5e1', backgroundColor: 'transparent', color: '#0f172a', padding: '8px 12px', borderRadius: '6px', fontSize: '10px', fontWeight: '700', cursor: 'pointer' }}>
                                                        IN PROGRESS
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatusUpdate(issue.issue_id, 'Resolved')}
                                                        style={{ border: '1px solid #cbd5e1', backgroundColor: 'transparent', color: '#475569', padding: '8px 12px', borderRadius: '6px', fontSize: '10px', fontWeight: '700', cursor: 'pointer' }}>
                                                        RESOLVED
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Reports;
