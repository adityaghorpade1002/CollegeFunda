import axios from 'axios';
const BASE_URL = 'http://localhost:3001/api/collegeMember';

const createFormData = (data, imageFile) => {
    const formData = new FormData();
    formData.append('data', JSON.stringify(data));
    if (imageFile) {
        formData.append('memberImage', imageFile);
    }
    return formData;
};

export const createCollegeMember = async (memberData, imageFile) => {
    const formData = createFormData(memberData, imageFile);
    const response = await axios.post(`${BASE_URL}`, formData);
    return response.data;
};
export const getCollegeMembers = async (cid) => {
    try {
        const response = await axios.get(`${BASE_URL}/${cid}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching college members:", error);
        throw error; // Or return an empty array: return [];
    }
};

export const updateCollegeMember = async (id, memberData, imageFile) => {
    const formData = createFormData(memberData, imageFile);
    const response = await axios.put(`${BASE_URL}/college-members/${id}`, formData);
    return response.data;
};

export const deleteCollegeMember = async (id) => {
    await axios.delete(`${BASE_URL}/college-members/${id}`);
};