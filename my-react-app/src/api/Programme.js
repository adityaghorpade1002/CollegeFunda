import axios from 'axios';

// Define the base URL for your student API. Replace with your actual backend URL.
const API_URL = 'http://localhost:3001/api/programme/';

export const addProgramme = async (data) => {
    try {
        
        const response = await axios.post(API_URL,data);
        return response.data;

    } catch (error) {
        console.error("Error creating programme:", error); 
        throw new Error('Failed to create programme in the server.');
    }
};


export const getProgram = async () => {
    try {
        
        const response = await axios.get(API_URL);
        console.log(response.data);
        return response.data;

    } catch (error) {
        console.error("Error creating programme:", error); 
        throw new Error('Failed to create programme in the server.');
    }
};