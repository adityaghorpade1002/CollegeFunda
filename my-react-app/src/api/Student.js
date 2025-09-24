import axios from 'axios';

// Define the base URL for your student API. Replace with your actual backend URL.
const API_URL = 'http://localhost:3001/api/students';



export const getStudents = async () => {
    try {
        
        const response = await axios.get(API_URL);
        
        
        return response.data;

    } catch (error) {
        console.error("Error fetching students:", error); 
        throw new Error('Failed to fetch students from the server.');
    }
};

export const loginWithPhone = async (phone) => {
  try {
    const response = await axios.post('http://localhost:3001/api/students/login', {
      phone: phone, 
    });

    return response.data;

  } catch (error) {
    console.error("Login API error:", error);
    if (error.response && error.response.data.message) {
      throw new Error(error.response.data.message);
    } else {
      throw new Error('Login failed. Please check your connection and try again.');
    }
  }
};



//Not Working Till Now
export const deleteStudent = async (studentId) => {
    try {
        // In a real app, you would make the API call like this:
        // const response = await axios.delete(`${API_URL}/${studentId}`);
        // return response.data;

        // For demonstration, we'll log the action and simulate success.
        console.log(`Deleting student with ID: ${studentId}`);
        return new Promise(resolve => setTimeout(() => resolve({ message: 'Student deleted successfully' }), 300));
        
    } catch (error) {
        console.error(`Error deleting student with ID ${studentId}:`, error);
        throw new Error('Failed to delete the student.');
    }
};
