import axios from 'axios';
let BASE_URL = 'http://localhost:3001/api';
export const logCollegeView = async (studentId, collegeId) => {
  try {
    // Replace with your actual backend endpoint URL
    const response = await axios.post('http://localhost:3001/api/students/log-view', {
      id: studentId,
      cid: collegeId,
    });
    
    console.log('College view logged successfully:', response.data);
    return response.data;

  } catch (error) {
    // Handle errors gracefully, e.g., don't crash the page if the call fails
    console.error("Error logging college view:", error.response ? error.response.data : error.message);
    // We don't need to re-throw the error here as it's a background task
  }
};





// --- Configuration ---
// If your API is hosted elsewhere, set the base URL
// axios.defaults.baseURL = 'http://localhost:8000'; // Example for local Django dev server

// Optional: Helper to get authentication token if needed
// const getAuthHeaders = () => {
//   const token = localStorage.getItem('adminToken'); // Or however you store your token
//   if (!token) return {};
//   return { Authorization: `Bearer ${token}` };
// };
export const getAdminLeads = async (page = 1, limit = 50, filterStatus, filterCollegeId, searchTerm) => {
    try {
        
        const response = await axios.get(`${BASE_URL}/lead/admin/leads`, {
            params: { 
                page, 
                limit, 
                filterStatus,     // <-- WAS MISSING
                filterCollegeId,  // <-- WAS 'collegeId'
                searchTerm        // <-- WAS MISSING
            },
        });
        return response.data;
    } catch (error) {
        console.error("API Error fetching admin leads:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to fetch leads');
    }
};


export const getAllCollegesBasic = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/lead/colleges/basic`);
        return response.data || []; // Ensure it always returns an array
    } catch (error) {
        console.error("API Error fetching basic colleges:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to fetch colleges');
    }
};


export const pushLeadsToCollege = async ({ leadId, newStatus }) => {
    if (!leadId || !newStatus ) {
        return Promise.reject(new Error("Lead ID or Status has not been provided."));
    }
    try {
        leadId.map(lid => console.log(lid));
        const response = await axios.put(`${BASE_URL}/lead/admin/update-status`,
            { leadId, newStatus }
        );
        // Backend returns { success: true, message: "...", updatedLeads: [...] }
        return response.data;
    } catch (error) {
        console.error("API Error pushing leads:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to push leads');
    }
};


// ... add this to your frontend Lead.js
export const getCollegeLeads = async (page = 1, limit = 50, filterStatus, filterCollegeId, searchTerm) => {
    try {
        const response = await axios.get(`${BASE_URL}/lead/handle/leads`, {
            params: { 
                page, 
                limit, 
                filterStatus,
                filterCollegeId,
                searchTerm
            },
        });
        return response.data; // { leads: [...], totalLeads: ... }
    } catch (error) {
        console.error("API Error fetching college leads:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to fetch leads');
    }
};