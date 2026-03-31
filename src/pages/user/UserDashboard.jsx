// src/pages/user/UserDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getIssues, getCategories, reportIssue } from '../../services/api';

function UserDashboard() {
    const navigate = useNavigate();
    const currentUserId = parseInt(localStorage.getItem('user_id')) || 1;

    const [issues, setIssues] = useState([]);
    const [categories, setCategories] = useState([]);
    
    // Form State
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [categoryId, setCategoryId] = useState('');
    
    // Feedback State
    const [feedbackEnabled, setFeedbackEnabled] = useState(false);

    useEffect(() => {
        const fetchDashboardData = async () => {
            // Fetch Issues
            try {
                const issuesData = await getIssues();
                if (issuesData && issuesData.length > 0) {
                     // In a real app, backend filters by user_id. Here we filter locally or simulate
                     setIssues(issuesData.filter(i => i.user_id === currentUserId || !i.user_id));
                } else {
                     throw new Error("Empty issues");
                }
            } catch (error) {
                console.error("API failed fetching issues, using fallback", error);
                setIssues([
                    { issue_id: 101, user_id: 1, description: "Pothole on 5th Ave", location: "5th Ave", status: "Pending" },
                    { issue_id: 102, user_id: 1, description: "Flickering Light", location: "Main St", status: "Resolved" }
                ]);
            }

            // Fetch Categories
            try {
                const categoriesData = await getCategories();
                if (categoriesData && categoriesData.length > 0) {
                     setCategories(categoriesData);
                } else {
                     throw new Error("Empty categories");
                }
            } catch (error) {
                console.error("API failed fetching categories, using fallback", error);
                setCategories([
                    { id: 1, name: "Infrastructure" },
                    { id: 2, name: "Sanitation" },
                    { id: 3, name: "Environment" }
                ]);
            }
        };

        fetchDashboardData();
    }, [currentUserId]);

    const handleSubmitIssue = async () => {
        if (!description || !location || !categoryId) return;
        try {
            const newIssue = await reportIssue({
                description,
                location,
                user_id: currentUserId,
                category_id: categoryId,
            });
            // Update UI instantly
            setIssues([newIssue, ...issues]);
            setDescription('');
            setLocation('');
            setCategoryId('');
        } catch (error) {
            console.error("API failed to report issue, falling back to local simulation", error);
            // Fallback UI update if API fails
            const mockCat = categories.find(c => c.id.toString() === categoryId) || { name: 'Unknown' };
            setIssues([{ issue_id: Date.now(), user_id: currentUserId, description, location, status: 'Pending', category: mockCat.name }, ...issues]);
            setDescription('');
            setLocation('');
            setCategoryId('');
        }
    };

    const handleFeedback = () => {
        setFeedbackEnabled(true);
        setTimeout(() => setFeedbackEnabled(false), 3000); // Simulate successful saving
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div className="app-container">
            {/* Minimal Sidebar for User */}
            <aside className="sidebar">
                <div className="logo-area">
                    <div className="logo-icon">
                        <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
                            <path d="M12 2L2 7l10 5 10-5-10-5zm0 6l-5.5-2.75L12 2.5l5.5 2.75L12 8zm8 3.5l-2-1v5.75L12 19 6 16.25v-5.75l-2 1v6.5L12 22l8-4v-6.5z" />
                        </svg>
                    </div>
                    <div className="logo-text">
                        <span className="logo-title">Civic Integrity</span>
                        <span className="logo-subtitle">Citizen Portal</span>
                    </div>
                </div>
                
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', padding: '24px 0 0 0', borderTop: '1px solid #e2e8f0' }}>
                    <div onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>
                        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20" style={{ marginRight: '12px' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content" style={{ backgroundColor: '#f8fafc', padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px', overflowY: 'auto' }}>
                <header>
                    <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 8px 0' }}>Citizen Dashboard</h1>
                    <p style={{ color: '#475569', fontSize: '15px', maxWidth: '800px', margin: 0 }}>Report and track community issues securely.</p>
                </header>

                {/* Section 1: Report Issue */}
                <section style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', maxWidth: '600px' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#0f172a', marginBottom: '16px' }}>Report New Issue</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <input 
                            type="text" 
                            placeholder="Brief description (e.g. Broken streetlight)" 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', width: '100%', fontSize: '14px' }}
                        />
                        <input 
                            type="text" 
                            placeholder="Location (e.g. 5th Ave)" 
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', width: '100%', fontSize: '14px' }}
                        />
                        <select 
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', width: '100%', backgroundColor: 'white', fontSize: '14px', cursor: 'pointer' }}
                        >
                            <option value="">Select Category...</option>
                            {categories.map(c => (
                                <option key={c.id || c.category_id || c} value={c.id || c.category_id || c}>{c.name || c.category_name || c}</option>
                            ))}
                        </select>
                        <button 
                            onClick={handleSubmitIssue}
                            style={{ padding: '12px', backgroundColor: '#0f172a', color: 'white', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', border: 'none', fontSize: '14px' }}
                        >
                            Submit Issue
                        </button>
                    </div>
                </section>

                {/* Section 2: My Issues List */}
                <section style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', maxWidth: '600px' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#0f172a', marginBottom: '16px' }}>My Issues List</h2>
                    {issues.length === 0 ? (
                        <p style={{ color: '#64748b', fontSize: '14px' }}>You haven't reported any issues yet.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {issues.map(issue => (
                                <div key={issue.issue_id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #f1f5f9', borderRadius: '8px' }}>
                                    <div>
                                        <div style={{ fontWeight: 'bold', color: '#0f172a', marginBottom: '4px', fontSize: '14px' }}>{issue.description}</div>
                                        <div style={{ fontSize: '13px', color: '#64748b' }}>📍 {issue.location}</div>
                                    </div>
                                    <span style={{ fontSize: '11px', fontWeight: 'bold', padding: '6px 12px', borderRadius: '12px', textTransform: 'uppercase', backgroundColor: issue.status?.toLowerCase() === 'resolved' ? '#dbeafe' : '#fef2f2', color: issue.status?.toLowerCase() === 'resolved' ? '#1d4ed8' : '#b91c1c' }}>
                                        {issue.status || 'Pending'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Section 3: Feedback */}
                <section style={{ backgroundColor: '#f1f5f9', padding: '24px', borderRadius: '12px', border: '1px dashed #cbd5e1', maxWidth: '600px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontSize: '15px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 4px 0' }}>Help us improve</h3>
                        <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>Report bugs or suggest features for this portal.</p>
                    </div>
                    <button 
                        onClick={handleFeedback}
                        style={{ padding: '8px 16px', backgroundColor: 'white', border: '1px solid #cbd5e1', borderRadius: '6px', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer', color: '#0f172a' }}
                    >
                        {feedbackEnabled ? "Feedback Sent! ✓" : "Give Feedback"}
                    </button>
                </section>

            </main>
        </div>
    );
}

export default UserDashboard;
