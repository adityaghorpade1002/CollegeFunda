import axios from 'axios';

// Base URL for programme API
const API_URL = 'http://localhost:3001/api/programme';

export const addProgramme = async (data) => {
    try {
        const response = await axios.post(API_URL, data);
        return response.data;
    } catch (error) {
        console.error("Error creating programme:", error);
        throw new Error('Failed to create programme in the server.');
    }
};

export const getProgram = async () => {
    try {
        const response = await axios.get(API_URL);
        console.log("Programmes fetched:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching programme:", error);
        throw new Error('Failed to fetch programme from the server.');
    }
};
