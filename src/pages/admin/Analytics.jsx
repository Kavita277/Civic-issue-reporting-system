// src/pages/Analytics.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getIssues } from '../../services/api';

// Icons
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

// UI Subcomponents
const StatCard = ({ title, count, color, bgColor = 'white' }) => (
    <div style={{ backgroundColor: bgColor, border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>{title}</span>
        <span style={{ fontSize: '36px', fontWeight: '900', color: color }}>{count}</span>
    </div>
);

function Analytics() {
    const navigate = useNavigate();
    const [issues, setIssues] = useState([]);

    // 1. LOAD ISSUES DATA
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
                console.error("API failed fetching issues, using fallback", error);
                setIssues([
                    { issue_id: 1, status: "Pending", category: "Waste Management" },
                    { issue_id: 2, status: "Resolved", category: "Street Lighting" },
                    { issue_id: 3, status: "In Progress", category: "Infrastructure" }
                ]);
            }
        };

        fetchIssues();
    }, []);

    // 2. CALCULATE STATS (TOP CARDS)
    const totalIssues = issues.length;
    const resolvedIssues = issues.filter(i => i.status?.toLowerCase() === 'resolved').length;
    const pendingIssues = issues.filter(i => i.status?.toLowerCase() === 'pending').length;
    const inProgressIssues = issues.filter(i => i.status?.toLowerCase() === 'in progress').length;

    // 3. CATEGORY BREAKDOWN
    const categoryCounts = issues.reduce((acc, issue) => {
        const cat = issue.category || 'Uncategorized';
        acc[cat] = (acc[cat] || 0) + 1;
        return acc;
    }, {});

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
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
                    <div className="nav-item" onClick={() => navigate('/reports')} style={{ cursor: 'pointer' }}>
                        <IconReports /> Reports
                    </div>
                    <div className="nav-item active" style={{ cursor: 'pointer' }}>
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
                    <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>System Insights</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', overflow: 'hidden', backgroundColor: '#cbd5e1' }}>
                            <img src="https://i.pravatar.cc/100?img=11" alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>
                </header>

                <div style={{ padding: '32px', flex: 1, overflowY: 'auto' }}>
                    <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 8px 0' }}>Analytics</h1>
                    <p style={{ color: '#475569', fontSize: '15px', maxWidth: '800px', margin: '0 0 32px 0', lineHeight: '1.5' }}>
                        High-level review of municipal issue resolutions and categorical volume.
                    </p>

                    {/* Top Stats Cards */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
                        <StatCard title="Total Issues" count={totalIssues} color="#0f172a" />
                        <StatCard title="Resolved" count={resolvedIssues} color="#1d4ed8" bgColor="#f0f9ff" />
                        <StatCard title="Pending" count={pendingIssues} color="#b91c1c" bgColor="#fef2f2" />
                        <StatCard title="In Progress" count={inProgressIssues} color="#c2410c" bgColor="#fff7ed" />
                    </div>

                    {/* Category Breakdown Section */}
                    <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '12px', border: '1px solid #e2e8f0', maxWidth: '600px' }}>
                        <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 24px 0' }}>Issues by Category</h2>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {Object.entries(categoryCounts).map(([category, count]) => (
                                <div key={category} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid #f1f5f9' }}>
                                    <span style={{ fontSize: '14px', color: '#475569', fontWeight: '600' }}>{category}</span>
                                    <span style={{ fontSize: '14px', color: '#334155', fontWeight: 'bold', backgroundColor: '#f1f5f9', padding: '6px 16px', borderRadius: '16px' }}>{count}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}

export default Analytics;
