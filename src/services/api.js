// src/services/api.js

// --- MOCK DATA FOR FRONTEND TESTING ---
let mockIssues = [
    {
        issue_id: 1,
        description: "Main Street Crevasse",
        location: "242 Main St, Downtown",
        status: "Pending",
        category: "Pothole"
    },
    {
        issue_id: 2,
        description: "Flickering Lamp Post",
        location: "Oak Avenue & 4th",
        status: "In Progress",
        category: "Street Light"
    },
    {
        issue_id: 3,
        description: "Overfilled Public Bins",
        location: "Central Plaza",
        status: "Resolved",
        category: "Waste Management"
    }
];

let mockCategories = [
    { id: 1, name: "Pothole" },
    { id: 2, name: "Street Light" },
    { id: 3, name: "Waste Management" },
    { id: 4, name: "Property Damage" }
];

export const getIssues = async () => {
    // Simulate network delay using Promises
    return new Promise(resolve => {
        setTimeout(() => resolve([...mockIssues]), 200);
    });
};

export const getCategories = async () => {
    return new Promise(resolve => {
        setTimeout(() => resolve([...mockCategories]), 100);
    });
};

export const reportIssue = async (data) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Find the category name based on the submitted ID
            const categoryName = mockCategories.find(c => c.id.toString() === data.category_id.toString())?.name || "Unknown";
            
            const newIssue = {
                issue_id: Date.now(), // Unique ID
                description: data.description,
                location: data.location,
                category: categoryName,
                status: "Pending" // All new issues start as pending
            };
            
            // Add to the top of the mock issues array
            mockIssues = [newIssue, ...mockIssues];
            resolve(newIssue);
        }, 300);
    });
};

export const updateIssueStatus = async (issueId, status) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const issueIndex = mockIssues.findIndex(i => i.issue_id === issueId);
            if (issueIndex > -1) {
                // Update the status in our local state memory
                mockIssues[issueIndex].status = status;
                resolve(mockIssues[issueIndex]);
            } else {
                reject(new Error("Issue not found"));
            }
        }, 300);
    });
};
