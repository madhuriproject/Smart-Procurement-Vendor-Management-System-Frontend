// import axios from "axios";

// const BASE_URL = "http://localhost:8097";

// //  View Purchase Orders
// export const getVendorPOs = (vendorId) => {
//   return axios.get(`${BASE_URL}/po/vendor/${vendorId}`);
// };

// //  Upload Documents
// export const uploadDocument = (data) => {
//   return axios.post(`${BASE_URL}/api/vendor-documents`, data);
// };

// //  Submit Invoice
// export const submitInvoice = (data) => {
//   return axios.post(`${BASE_URL}/invoices`, data);
// };

// // 🔹 View Ratings
// export const getVendorRatings = (vendorId) => {
//   return axios.get(`${BASE_URL}/api/vendor-ratings/vendor/${vendorId}`);
// };


// import api from "./axios";

// export const uploadDocument = (data) => {
//   return api.post("/api/vendor-documents", data);
// };

// export const getVendorDocuments = () => {
//   return api.get("/api/vendor-documents");
// };

// export const createDelivery = (data) => {
//   return api.post("/api/deliveries", data);
// };

// export const getDeliveries = () => {
//   return api.get("/api/deliveries");
// };

// export const submitInvoice = (data) => {
//   return api.post("/invoices", data);
// };

// export const getVendorRatings = (vendorId) => {
//   return api.get(`/api/vendor-ratings?vendorId=${vendorId}`);
// };

// export const getVendorPOs = (vendorId) => {
//   return api.get(`/po?vendorId=${vendorId}`);
// };
// // GET ALL
// export const getAllInvoices = () => {
//   return axios.get(API);
// };

// // SEARCH BY ID
// export const searchInvoice = (id) => {
//   return axios.get(`${API}/${id}`);
// };
















import api from "./axios";

// Upload Document
export const uploadDocument = (data) => {
  return api.post("/api/vendor-documents", data);
};

// Get Vendor Documents
export const getVendorDocuments = () => {
  return api.get("/api/vendor-documents");
};

// Create Delivery
export const createDelivery = (data) => {
  return api.post("/api/deliveries", data);
};

// Get Deliveries
export const getDeliveries = () => {
  return api.get("/api/deliveries");
};

// Submit Invoice
export const submitInvoice = (data) => {
  return api.post("/invoice", data);
};

// Get All Invoices
export const getAllInvoices = () => {
  return api.get("/invoice");
};

// Search Invoice by ID
export const searchInvoice = (id) => {
  return api.get(`/invoice/${id}`);
};

// Vendor Ratings
export const getVendorRatings = (vendorId) => {
  return api.get(`/api/vendor-ratings?vendorId=${vendorId}`);
};

// Vendor Purchase Orders
export const getVendorPOs = (vendorId) => {
  return api.get(`/po?vendorId=${vendorId}`);
};