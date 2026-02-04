import axios from "axios";


const BASE_URL = import.meta.BASE_URL;

const api = axios.create({
    
    baseURL: BASE_URL,

});

export default api;