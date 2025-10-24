// Add this new function to your existing API file
 import axios from 'axios';

export const getColleges = async (page = 1, searchQuery = '') => {
    try {
        // Build the URL with query parameters
        let url = `http://localhost:3001/api/college?page=${page}`;
        
        // NEW: If there's a search query, add it to the URL
        if (searchQuery) {
            // encodeURIComponent handles spaces and special characters
            url += `&search=${encodeURIComponent(searchQuery)}`;
        }
        
        const response = await axios.get(url);
        return response.data;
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


export const getGalleryData = async (collegeId) => {
    try {
        console.log("In gallery Data : "+collegeId);
        const response = await axios.get(`http://localhost:3001/api/collegeFacilities/galleryData/${collegeId}`);
        console.log(response.data);
        return response.data; 
    } catch (error) {
        console.error("API Error fetching gallery data:", error);
        throw error;
    }   
};

export const getReviewData = async (cid) => {
  // ... (logic remains the same)

  try {
    const response = await axios.get(`http://localhost:3001/api/collegereview/${cid}`);
    const reviews = response.data;

    if (!reviews || reviews.length === 0) {
      return {
        // REMOVED 'categories' from here
        summary: { average: 0, total: 0 },
        reviews: [],
      };
    }

    const total = reviews.length;
    const sumOfRatings = reviews.reduce((acc, review) => acc + review.rating, 0);
    const average = total > 0 ? sumOfRatings / total : 0;
    console.log("Inside review : " +reviews);
    return {
      summary: {
        average: average,
        total: total,
        // REMOVED 'categories' from here
      },
      reviews: reviews,
    };

  } catch (error) {
    console.error("API Error fetching review data:", error);
    throw error;
  }
};


export const getFacilitiesByCollegeId = async (collegeId) => {
  const API_URL = 'http://localhost:3001/api/facilityDetail'; // Your backend URL
  const response = await axios.get(`${API_URL}/${collegeId}`);
  console.log("INside get facility by college id  : "+response.data);
  console.log(response);
  return response.data;
};

export const getFacilityCategories = async (collegeId) => {
  const API_URL = 'http://localhost:3001/api/facilityDetail'; // Your backend URL
  const response = await axios.get(`${API_URL}/categories/${collegeId}`);
  return response.data;
};





export const fetchDepartmentsWithFaculty = async (collegeId) => {
  const API_URL = 'http://localhost:3001/api/collegeDepartment'; // Your backend URL
  const response = await axios.get(`${API_URL}/with-faculty/${collegeId}`);
  return response.data;
};




export const fetchCollegeMembers = async (collegeId) => {
  
  const MEMBER_API_URL = 'http://localhost:3001/api/collegeMember';
  const response = await axios.get(`${MEMBER_API_URL}/${collegeId}`);
  return response.data;
};


export const fetchSearchSuggestions = async (query = '') => {
  // This function now points to your comprehensive search endpoint
  console.log("Fetching search suggestions for query: ", query);
  const q = query;
  const API_ENDPOINT = `http://localhost:3001/api/college/search?q=${q}&page=1`; // Limit to 5 for suggestions

  try {
    const response = await fetch(API_ENDPOINT);
    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }

    const result = await response.json();
    
    // The colleges are in the 'data' property of the response
    console.log("Search Suggestions: ", result);
    return result.data || [];

  } catch (error) {
    console.error("Failed to fetch search suggestions:", error);
    throw error;
  }
};




export const fetchSearchResults = async (filters = {}) => {
  const API_URL = 'http://localhost:3001/api/college/search';
  try {
    // This creates a query string (e.g., "?q=engineering&city=Pune")
    // from the filters object, automatically handling empty values.
    const params = new URLSearchParams();
    const limit = filters.limit || 10; 
    const page = filters.page || 1;

    params.append('limit', limit);
    params.append('page', page);
    if (filters.query) params.append('q', filters.query);
    if (filters.city) params.append('city', filters.city);
    if (filters.state) params.append('state', filters.state);
    if (filters.rating) params.append('rating', filters.rating);
    if (filters.minFees) params.append('minFees', filters.minFees);
    if (filters.maxFees) params.append('maxFees', filters.maxFees);
    // Add other filters like programId, courseId here if needed

    const response = await axios.get(`${API_URL}?${params.toString()}`);
    
    // The backend returns { message, data, pagination }
    // We return the useful parts to the component.
    console.log("Search Results: ", response.data);
    return {
      colleges: response.data.data,
      pagination: response.data.pagination
    };

  } catch (error) {
    console.error("Failed to fetch search results:", error.response?.data || error.message);
    // Re-throw the error so the component can catch it and display a message.
    throw error;
  }
};


// ... (keep your other API functions)
export const fetchCitiesByState = async (stateName) => {
  const response = await axios.get(`http://localhost:3001/api/college/states/${stateName}/cities`);
  return response.data;
};

// Also, create a function to get all unique states
export const fetchAllStates = async () => {
    const response = await axios.get('http://localhost:3001/api/college/states');
    return response.data;
};
// Also, create a function to get all unique states
export const fetchAllCities = async () => {
    const response = await axios.get('http://localhost:3001/api/college/cities');
    return response.data;
};


export const getCollegeNbaPrograms = async (cid) => {
    const response = await axios.get(`http://localhost:3001/api/nbaPrograms/${cid}`);
    return response.data;
};