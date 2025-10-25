
import commonAPI from "./commonAPI";
import serverURL from "./serverURL";


export const addStudentAPI = async (reqBody) => {
    return await commonAPI('POST', `${serverURL}/student`,reqBody)
}

export const getAllStudentAPI = async () => {
    return await commonAPI('GET', `${serverURL}/get-all-students`)
}

export const editStudentAPI = async (email,reqBody) => {
    return await commonAPI('PUT',`${serverURL}/edit-student/${email}`,reqBody)
}

export const deleteStudentAPI = async (email) => {
    return await commonAPI('DELETE',`${serverURL}/delete-student/${email}`)
}