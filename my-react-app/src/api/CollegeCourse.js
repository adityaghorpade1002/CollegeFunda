// src/api/courseApi.js
import axios from 'axios';

const API_BASE = "http://localhost:3001/api";

// ✅ Fetch courses by programme ID
export const fetchCoursesByProgramme = async (pid) => {
    if (!pid) {
        console.error("❌ fetchCoursesByProgramme called with invalid pid:", pid);
        return [];
    }
    try {
        console.log("📡 Fetching all courses for programme ID:", pid);
        const response = await axios.get(`${API_BASE}/collegeCourse/programme/${Number(pid)}`);
        console.log("✅ Courses fetched:", response.data);
        return response.data;
    } catch (error) {
        console.error("❌ Error fetching courses:", error);
        throw new Error("Failed to fetch courses.");
    }
};

// ✅ Fetch all programmes
export const fetchAllProgrammes = async () => {
    try {
        console.log("📡 Fetching all programmes...");
        const response = await axios.get(`${API_BASE}/programme`);
        console.log("✅ Programmes fetched:", response.data);
        return response.data;
    } catch (error) {
        console.error("❌ Error fetching programmes:", error);
        throw new Error("Failed to fetch programmes.");
    }
};

// ✅ Save new college-course relationship + cutoff
export const saveCollegeCourse = async (data) => {
    try {
        console.log("📡 Saving new college-course relation:", data);
        const response = await axios.post(
            `${API_BASE}/collegeCourse/college-courses`,
            data
        );
        console.log("✅ College-course saved:", response.data);
        return { success: true, savedData: response.data };
    } catch (error) {
        console.error("❌ Error creating course/cutoff:", error);
        throw new Error("Failed to create course/cutoff in the server.");
    }
};

// ✅ Fetch course details by collegeId (cid) and courseRelationId (crid)
export const fetchCourseDetails = async (cid, crid) => {
    if (!cid || !crid) {
        console.error("❌ Invalid cid or crid passed to fetchCourseDetails:", cid, crid);
        return null;
    }

    try {
        console.log("📡 Fetching course details with:", { cid, crid });
        const response = await axios.get(
            `${API_BASE}/collegeCourse/details/${Number(cid)}/${Number(crid)}`
        );
        console.log("✅ Course details fetched:", response.data);
        return response.data;
    } catch (error) {
        console.error("❌ Error fetching course details:", error);
        throw new Error("Failed to fetch course details.");
    }
};

export const fetchCoursesByStream = async (cid, pid) => {
    if (!cid || !pid) {
        console.error("❌ Invalid cid or crid passed to fetchCourseDetails:", cid, pid);
        return null;
    }

    try {
        console.log("📡 Fetching course details with:", { cid, pid });
        const response = await axios.get(
            `${API_BASE}/collegeCourse/stream/${Number(cid)}/${Number(pid)}`
        );
        console.log("✅ Course details fetched:", response.data);
        return response.data;
    } catch (error) {
        console.error("❌ Error fetching course details:", error);
        throw new Error("Failed to fetch course details.");
    }
};


export const fetchAllCollegeCourses = async (cid) => {
    try {
        console.log("Fetching all courses for college ID:", cid);
        const response = await axios.get(`${API_BASE}/collegeCourse/${Number(cid)}`);
        console.log("Courses fetched:", response.data);
        return response.data;
    }
    catch (err) {
        console.log("Error Fetching College Course Details");
    }

};






export const fetchAllCutoffsByCollege = async (collegeId) => {
    const API_URL = 'http://localhost:3001/api/collegeCourse/by-college'; // Your backend URL
    const response = await axios.get(`${API_URL}/${collegeId}`);
    return response.data;
};



// ... (keep existing functions)

export const fetchAllAdmissionStepsByCollege = async (collegeId) => {
    const ADMISSION_API_URL = 'http://localhost:3001/api/admission-process';
    const response = await axios.get(`${ADMISSION_API_URL}/by-college/${collegeId}`);
    return response.data;
};

export const fetchAllEligibilityByCollege = async (collegeId) => {
    const ELIGIBILITY_API_URL = 'http://localhost:3001/api/eligibility';
    const response = await axios.get(`${ELIGIBILITY_API_URL}/by-college/${collegeId}`);
    return response.data;
};

export const deleteCollegeCourse = async (ccid) => {
    const response = await axios.delete(`${API_BASE}/collegeCourse/${ccid}`);
    return response.data;
};

export const fetchCollegeCourseById = async (ccid) => {
    const response = await axios.get(`${API_BASE}/collegeCourse/college-courses/${ccid}`);
    return response.data;
};

export const updateCollegeCourse = async (ccid, courseData) => {
    const response = await axios.put(`${API_BASE}/collegeCourse/update-course/${ccid}`, courseData);
    return response.data;
};
