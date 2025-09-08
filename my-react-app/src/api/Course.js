import axios from 'axios';

// Define the base URL for your student API. Replace with your actual backend URL.
const API_URL = 'http://localhost:3001/api/course';



export const getCourses = async () => {
    try {
        
        const response = await axios.get(API_URL);
        return response.data;

    } catch (error) {
        console.error("Error fetching students:", error); 
        throw new Error('Failed to fetch students from the server.');
    }
};
