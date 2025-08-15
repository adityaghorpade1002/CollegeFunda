import axios from 'axios';

export const register = async (formData) => {
  try {
    const response = await axios.post('http://localhost:3001/api/students', formData);
    return {
      success: true,
      message: "Registered successfully!",
      data: response.data
    };
  } catch (error) {
    if (error.response) {
      console.error("API Error Response:", error.response.data);
      return {
        success: false,
        message: error.response.data.message || "Failed to register student"
      };
    } else {
      console.error("API Error in student registration:", error.message);
      return {
        success: false,
        message: "Something went wrong. Please try again."
      };
    }
  }
};