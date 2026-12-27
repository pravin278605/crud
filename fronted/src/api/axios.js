import axios from "axios";

const api = axios.create({
    baseURL:'http://16.176.216.161:3000',
    dewithCredentials:true
});
export default api;