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
