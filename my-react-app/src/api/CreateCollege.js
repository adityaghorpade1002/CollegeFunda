import axios from 'axios';

export const createCollege = async (formData) => {
    
    const submissionData = new FormData();

    
    for (const key in formData) {
        if (formData[key] !== null) {
            submissionData.append(key, formData[key]);
        }
    }

    try {
        
        const response = await axios.post('http://localhost:3001/api/college', submissionData);
        alert(response.data.message); 
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("API Error Response:", error.response.data);
            throw new Error(error.response.data.message || 'Failed to create college');
        } else {
            console.error("API Error in createCollege:", error.message);
            throw error;
        }
    }
};