import axios from 'axios';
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