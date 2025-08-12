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


// try {
//       const response = await fetch("http://localhost:5000/api/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const result = await response.json();
//       if (result.success) {
//         console.log("✅ API Response:", result.formData);
//         setApiResponse(result.formData);
//       } else {
//         setApiResponse({ error: result.message });
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       setApiResponse({ error: "Something went wrong." });
//     }