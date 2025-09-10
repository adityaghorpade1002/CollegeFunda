// src/api/courseApi.js
import axios from 'axios';
// Simulates fetching the master list of all courses
export const fetchCoursesByProgramme = async (pid) => {
    console.log("Fetching all courses...");
    // In a real app, this would be a database call.
    const response = await axios.get(`http://localhost:3001/api/collegeCourse/programme/${pid}`);
    const data = response.data;
    console.log(data);
    return data;
};

// Simulates fetching the master list of all programmes
export const fetchAllProgrammes = async () => {
    const response = await axios.get('http://localhost:3001/api/programme');
    const data = response.data;
    console.log(data);

    return data;
};

// Simulates saving the new college-course relationship to the database
export const saveCollegeCourse = async (data) => {
    try {
        const response = await axios.post('http://localhost:3001/api/collegeCourse/addCollegeCourse/addCutoff', data);
        return { success: true, savedData: data }; 
    }
    catch (error) {
        console.error("Error creating course/cutoff:", error);
        throw new Error('Failed to create course/cutoff in the server.');
    }


};

// export const courseDetails = async(data) => {
//     try{

//     }
// }