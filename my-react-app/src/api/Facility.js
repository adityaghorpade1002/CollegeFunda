import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api/facilityDetail';

export const getCollegeFacilities = async (collegeId) => {
    
    if (!collegeId) {
        console.error('getCollegeFacilities Error: collegeId parameter is required.');
        throw new Error('College ID is required to fetch facilities.');
    }

    try {
        
        const url = `${API_BASE_URL}/${collegeId}`;
        const response = await axios.get(url);
        return response.data || [];

    } catch (error) {
        console.error('API Error fetching college facilities:', error.response?.data || error.message);
        throw error;
    }
};
export const createFacility = async (facilityData, imageFile) => {
    // 1. Create FormData
    const formData = new FormData();

    // 2. Prepare the text data object
    const textData = {
        title: facilityData.title,
        description: facilityData.description || '', // Ensure it's a string
        category: facilityData.category,
        cid: facilityData.cid, // College ID
        details: facilityData.details || [] // Ensure details is an array
    };

    // 3. Append the JSON stringified text data under the key 'data'
    //    *** This is the key change ***
    formData.append('data', JSON.stringify(textData));

    // 4. Append Image File (ensure the key matches multer on backend)
    if (imageFile) {
        // Your backend route uses upload.single('imageFile')
        formData.append('imageFile', imageFile);
    } else {
        console.error("createFacility error: Image file is missing.");
        throw new Error("Facility image is required.");
    }

    try {
        
        console.log("Sending FormData:", formData); // Optional: log FormData content before sending

        const response = await axios.post(API_BASE_URL, formData);
        // 6. Return Data
        console.log("Inside Facilitiy Add Api : "+response.data);
        return response.data;
    } catch (error) {
        // 7. Handle Errors
        console.error('API Error creating facility:', error.response?.data || error.message);
        // Log the full error object for more details if needed
        console.error('Full Axios error:', error);
        throw error;
    }
};



export const updateFacility = async (facilityId, facilityData, imageFile) => {

    if (!facilityId) {
        console.error("updateFacility error: facilityId is missing.");
        throw new Error("Facility ID is required for update.");
    }

    // 1. Create FormData object
    const formData = new FormData();

    // 2. Prepare the text data object
    const textData = {};
    // Only include fields that are actually provided in facilityData
    if (facilityData.title !== undefined) textData.title = facilityData.title;
    if (facilityData.description !== undefined) textData.description = facilityData.description;
    if (facilityData.category !== undefined) textData.category = facilityData.category;
    // Always include details, even if it's an empty array, so backend can process it
    textData.details = facilityData.details || [];

    // 3. Append the JSON stringified text data under the key 'data'
    //    *** This mirrors the fix made for createFacility ***
    formData.append('data', JSON.stringify(textData));

    // 4. Append *New* Image File (if provided) under the correct key 'imageFile'
    //    *** Key name corrected from 'image' to 'imageFile' ***
    if (imageFile) {
        formData.append('imageFile', imageFile); // Match backend multer key
    }

    try {

        const url = `${API_BASE_URL}/${facilityId}`; 

        const response = await axios.put(url, formData);
        // 6. Return Data
        return response.data;
    } catch (error) {
        // 7. Handle Errors
        console.error(`API Error updating facility ${facilityId}:`, error.response?.data || error.message);
        console.error('Full Axios error:', error); // Log full error for details
        throw error;
    }
};


export const deleteFacility = async (facilityId) => {
    // 1. Input Validation: Check if facilityId is provided.
    if (!facilityId) {
        console.error("deleteFacility error: facilityId is missing.");
        throw new Error("Facility ID is required for deletion.");
    }

    try {
        // 2. Construct URL: Create the specific endpoint URL for deleting the facility.
        const url = `${API_BASE_URL}/delete-facility/${facilityId}`;
        // console.log(`Attempting to delete facility at: ${url}`); // Optional: Log for debugging

        // 3. Make API Call: Send a DELETE request to the constructed URL.
        const response = await axios.delete(url);

        // 4. Return Data: Return the data part of the successful response (often a confirmation message).
        return response.data; // e.g., { message: 'Facility deleted successfully.' }

    } catch (error) {
        // 5. Handle Errors: Catch errors during the API call.
        console.error(`API Error deleting facility ${facilityId}:`, error.response?.data || error.message);
        // Re-throw the error for the calling component (CollegeEdit) to handle.
        throw error;
    }
};