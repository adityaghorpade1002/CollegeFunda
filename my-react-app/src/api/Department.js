import axios from 'axios';

const BASE_URL = 'http://localhost:3001/api';

export const createNbaProgram = async (programData) => {
    alert(programData);
    console.log(programData);
    const response = await axios.post(`${BASE_URL}/nbaPrograms`, programData);
    return response.data; // Expects the newly created program record
};
export const deleteCollegeNbaProgram = async (cnid) => {
    // We use axios.delete for DELETE requests
    const response = await axios.delete(`${BASE_URL}/nbaPrograms/delete/${cnid}`);
    return response.data;
};

export const createDepartment = async ({ cid, department_name }) => {
    const response = await axios.post(`${BASE_URL}/collegeDepartment`, { cid, department_name });
   alert(response.data.collegeDepartmentData.cdid); 
    return response.data.collegeDepartmentData; // expect { cdid, ... }
};

export const createCollegeFaculty = async ({ name, image, specialist, description, experience }) => {
    // If image is a File, send as multipart
    if (image instanceof File) {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('image', image);
        if (specialist) formData.append('specialist', specialist);
        if (description) formData.append('description', description);
        if (typeof experience !== 'undefined') formData.append('experience', experience);
        const response = await axios.post(`${BASE_URL}/collegeFaculty`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data; // expect { cfid, ... }
    }
    // Else treat as text URL
    const response = await axios.post(`${BASE_URL}/collegeFaculty`, {
        name,
        image,
        specialist,
        description,
        experience,
    });
    return response.data; // expect { cfid, ... }
};

export const linkDepartmentFaculty = async ({ cfid, cdid, designation }) => {
    const response = await axios.post(`${BASE_URL}/collegeFaculty/departmentFaculties`, { cfid, cdid, designation });
    return response.data; // expect link success
};

export const fetchDepartmentsByCollege = async (cid) => {
    const response = await axios.get(`${BASE_URL}/collegeDepartment`, { params: { cid } });
    return response.data; // expect array of { cdid, department_name, ... }
};


export const updateCollegeDepartment = async (cdid, departmentData) => {
    const response = await axios.put(`${BASE_URL}/collegeDepartment/department-update/${cdid}`, departmentData);
    return response.data;
};

export const deleteCollegeDepartment = async (cdid) => {
    const response = await axios.delete(`${BASE_URL}/collegeDepartment/department-delete/${cdid}`);
    return response.data;
};

export const getFacultiesByDepartment = async (cdid) => {
    const response = await axios.get(`${BASE_URL}/collegeDepartment/${cdid}/faculties`);
    return response.data;
};

export const removeFacultyFromDepartment = async (dfid) => {
    await axios.delete(`${BASE_URL}/collegeDepartment/department-faculties/${dfid}`);
};