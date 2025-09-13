import { commonApi } from "./commonApi";
import { serverURL } from "./serverURL"


//api to add Job data

export const addJobDataAPI = async (reqBody)=>{
    return await commonApi("POST",`${serverURL}/jobs`,reqBody)
}

// api to get all job data

export const getallJobDataAPI = async ()=>{ 
    return await commonApi("GET",`${serverURL}/jobs`,"")
}

// api to delete job

export const deleteJobDataAPI = async (id)=>{
    return await commonApi("DELETE",`${serverURL}/jobs/${id}`,"")
}

// api to get edit job data

export const getEditJobDataAPI = async (id)=>{
    return await commonApi("GET",`${serverURL}/jobs/${id}`,"")
}
//api to update the edit job data

export const updateEditJobDataAPI = async (id ,reqBody)=>{
    return await commonApi("PUT",`${serverURL}/jobs/${id}`,reqBody)
}
