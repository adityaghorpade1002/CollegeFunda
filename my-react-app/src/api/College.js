// Add this new function to your existing API file
 import axios from 'axios';

export const getColleges = async () => {
    try {
        const response = await axios.get('http://localhost:3001/api/college');
        console.log(response.data.data);
        return response.data.data; 
    } catch (error) {
        console.error("API Error fetching colleges:", error);
        throw error;
    }
};


// export const getColleges = () => {
//     // Simulate a network delay
    
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(mockColleges);
//         }, 1000); // 1-second delay
//     });
// };

// Add these new functions to your existing api file

// Mock function to get a single college's main details by its ID
export const getCollegeById = async (cid) => {
    console.log(`Fetching details for college ID: ${cid}`);
    // In a real app, this would be a fetch call: fetch(`/api/colleges/${id}`)
     try {
        const response = await axios.get(`http://localhost:3001/api/college/${cid}`);
        console.log(response.data.data);
        return response.data.data; 
    } catch (error) {
        console.error("API Error fetching colleges:", error);
        throw error;
    }


};

export const getCollegeCourses = async (cid) => {
    console.log(`Fetching courses for college ID: ${cid}`);
    // In a real app, this would be a fetch call: fetch(`/api/colleges/${id}/courses`)
    try {   
        const response = await axios.get(`http://localhost:3001/api/collegeCourse/${cid}`);
        console.log(response.data);
        return response.data; 
    } catch (error) {
        console.error("API Error fetching college courses:", error);
        throw error;
    }

}

export const getCollegeDepartments = async (cid) => {
    console.log(`Fetching departments for college ID: ${cid}`);
    // In a real app, this would be a fetch call: fetch(`/api/colleges/${id}/departments`)
     try {   
        const response = await axios.get(`http://localhost:3001/api/collegeDepartment/${cid}`);
        console.log(response.data);
        return response.data; 
    } catch (error) {
        console.error("API Error fetching college courses:", error);
        throw error;
    }
    
};


// Mock function to get related data
export const getCollegeRelatedData = async (id) => {
    console.log(`Fetching related data for college ID: ${id}`);
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                nbaList: [
                    { id: 1, program_name: "Computer Engineering", start_date: "2022-07-01", end_date: "2025-06-30" },
                    { id: 2, program_name: "Information Technology", start_date: "2023-07-01", end_date: "2026-06-30" },
                ],
              
                departments: [
                    { id: 201, name: "Computer Engineering" },
                    { id: 202, name: "Electronics & Telecommunication" },
                ],
              leads: [
                    { id: 301, name: "Rohan Sharma", phone: "9876543210", email: "rohan@example.com", course_interested: "B.E. Computer Engineering" },
                    { id: 302, name: "Priya Singh", phone: "9876543211", email: "priya@example.com", course_interested: "M.E. Data Science" },
                ],
                facilities: [
                    { id: 401, name: "Central Library" },
                    { id: 402, name: "Hostel Facility" },
                    { id: 403, name: "Gymnasium" },
                ],
            });
        }, 800);
    });
};



// ... your other functions ...

export const updateCollege = async (cid, formData) => { // MODIFIED: Accepts two arguments
  try {
    // Use the 'cid' for the URL and 'formData' for the body
    const response = await axios.put(`http://localhost:3001/api/college/${cid}`, formData, {
      headers: {
        // This header tells the server to expect a file upload
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error("API Error updating college:", error.response?.data || error.message);
    throw error;
  }
};