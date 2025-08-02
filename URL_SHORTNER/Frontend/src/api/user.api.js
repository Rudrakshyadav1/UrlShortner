import { axiosInstance} from "../utils/axiosInstance";

export const login=async (email,password)=>{
    const {data}= await axiosInstance.post("/api/auth/login",{email,password});
    return data;
}
export const register=async (email,password,firstname,lastname)=>{
    const {data}= await axiosInstance.post("/api/auth/register",{ firstname, lastname, email, password });
    return data;
}
export const logout=async ()=>{
    const {data}= await axiosInstance.get("/api/auth/logout");
    return data;
}
export const getCurrentUser=async ()=>{
    const {data}= await axiosInstance.get("/api/auth/per");
    return data;
}
export const getUrl=async () => {
    const response = await axiosInstance.get('/get/userUrl');
    return response.data.urls;
  }