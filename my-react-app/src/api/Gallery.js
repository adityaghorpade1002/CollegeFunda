// src/api/Gallery.js

import axios from 'axios';

const BASE_URL = 'http://localhost:3001/api'; // Ensure this is your backend URL

export const createGalleryWithImages = async ({ cid, gallery_name, images }) => {
    const formData = new FormData();

    // Append the text data
    formData.append('cid', cid);
    formData.append('facility_name', gallery_name);

    // Append each image file.
    // The backend (using multer) will receive these as an array under the 'images' key.
    for (const image of images) {
        formData.append('images', image);
    }

    const response = await axios.post(`${BASE_URL}/collegeFacilities/galleries`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};



// src/api/Facility.js

export const createFacility = async (facilityData) => {
    const formData = new FormData();

    // 1. Prepare the 'data' object with all non-file information.
    const dataPayload = {
        cid: facilityData.cid,
        title: facilityData.title,
        description: facilityData.description,
        category: facilityData.category,
        details: facilityData.details // The details array is included here
    };

    // 2. Append the 'data' object as a JSON string.
    // This matches what your backend controller expects: JSON.parse(req.body.data)
    formData.append('data', JSON.stringify(dataPayload));

    // 3. Append the single image file under the correct key 'imageFile'.
    // This matches your route: upload.single('imageFile')
    if (facilityData.images) { // 'images' in your state holds the single File object
        formData.append('imageFile', facilityData.images);
    }

    // The rest of the function remains the same.
    const response = await axios.post(`${BASE_URL}/facilityDetail`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};


// src/api/Member.js

export const createCollegeMember = async (memberData) => {
    const formData = new FormData();

    // 1. Prepare the 'data' object with all non-file information.
    const dataPayload = {
        cid: memberData.cid,
        name: memberData.name,
        designation: memberData.designation,
        description: memberData.description,
    };

    // 2. Append the 'data' object as a JSON string.
    // This matches what your backend controller expects: JSON.parse(req.body.data)
    formData.append('data', JSON.stringify(dataPayload));

    // 3. Append the single image file under the correct key 'memberImage'.
    // This matches your route: upload.single('memberImage')
    if (memberData.image) {
        formData.append('memberImage', memberData.image);
    }

    // Ensure the URL matches your route file (e.g., /college-members)
    const response = await axios.post(`${BASE_URL}/collegeMember`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};