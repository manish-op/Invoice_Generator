import axios from "axios";

export const getAllInvoices =  (baseURL, ) => {
    return axios.get(`${baseURL}/invoices`);
};

export const saveInvoice = (baseURL, payload) => {
    return axios.post(`${baseURL}/invoices`, payload);
};

export const deleteInvoice = (baseURL, id) => {
    return axios.delete(`${baseURL}/invoices/${id}`);
};

export const sendInvoice = (baseURL, token, formData) => {
    return axios.post(`${baseURL}/invoices/sendinvoice`, formData, {headers: {Authorization: `Bearer ${token}`}});
}
