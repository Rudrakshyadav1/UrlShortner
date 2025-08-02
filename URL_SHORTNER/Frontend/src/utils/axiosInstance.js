import axios from 'axios';

export const createAxiosInstance = () => {
    return axios.create({
        baseURL: `http://localhost:${import.meta.env.VITE_PORT}`, 
        timeout:10000,
        withCredentials:true
    });
};
export const axiosInstance =createAxiosInstance();