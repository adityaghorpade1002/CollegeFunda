import axios from 'axios';

const BASE_URL = 'http://localhost:3001/api/contact';

export const contactData = async (data) => {
    try {
        const response = await axios.post(`${BASE_URL}`, data);
        return response.data;
    }
    catch (error) {
        console.error("API Error submitting contact form:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to submit contact form');
    }
};  


export const getContactMessages = async (filter, page = 1, limit = 10) => {
    try {
        const response = await axios.get(`${BASE_URL}/messages`, {
            params: { filter, page, limit }
            // Add auth headers if your admin routes are protected
            // headers: { 'Authorization': `Bearer ${token}` } 
        });
        return response.data; // { messages: [...], totalMessages: ... }
    } catch (error) {
        console.error("API Error fetching contacts:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to fetch messages');
    }
};

export const markMessageAsRead = async (id) => {
    try {
        const response = await axios.put(`${BASE_URL}/messages/${id}/read`);
        return response.data;
    } catch (error) {
        console.error("API Error marking as read:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to update message');
    }
};