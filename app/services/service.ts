import axios from "axios";
import {
  ProductData,
  ProcedureData,
  LabTestData,
} from "@/app/store/slices/serviceSlice";

const getAuthHeaders = (token?: string) => {
  const authToken = token || localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${authToken}`,
  };
};

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
});

export const apiService = {
  get: async (url: string, token?: string) => {
    try {
      const response = await axiosInstance.get(url, { headers: getAuthHeaders(token) });
      return response.data;
    } catch (err: any) {
      throw new Error(
        err.response?.data?.message || err.message || `Failed to fetch ${url}`
      );
    }
  },
};

// --- Products ---

export const createProduct = async (productData: ProductData) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/products`,
      productData,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to create product"
    );
  }
};

export const getProducts = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/products/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to fetch products"
    );
  }
};

export const getProductById = async (clinicId: string, id: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/products/${clinicId}/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch product with ID ${id}`
    );
  }
};

export const updateProduct = async (
  clinicId: string,
  id: string,
  productData: Partial<ProductData>
) => {
  try {
    const response = await axios.put(
      `${process.env.NEXT_PUBLIC_BASE_URL}/products/${clinicId}/${id}`,
      productData,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to update product with ID ${id}`
    );
  }
};

export const deleteProduct = async (clinicId: string, id: string) => {
  console.log(`Deleting product with ID: ${id} from clinic: ${clinicId}`);
  try {
    const response = await axios.delete(
      `${process.env.NEXT_PUBLIC_BASE_URL}/products/${clinicId}/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to delete product with ID ${id}`
    );
  }
};

// --- Procedures ---

export const createProcedure = async (procedureData: ProcedureData) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/procedures`,
      procedureData,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to create procedure"
    );
  }
};

export const getProcedures = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/procedures/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to fetch procedures"
    );
  }
};

export const getProcedureById = async (clinicId: string, id: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/procedures/${clinicId}/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch procedure with ID ${id}`
    );
  }
};

export const updateProcedure = async (
  clinicId: string,
  id: string,
  procedureData: Partial<ProcedureData>
) => {
  try {
    const response = await axios.put(
      `${process.env.NEXT_PUBLIC_BASE_URL}/procedures/${clinicId}/${id}`,
      procedureData,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to update procedure with ID ${id}`
    );
  }
};

export const deleteProcedure = async (clinicId: string, id: string) => {
  try {
    const response = await axios.delete(
      `${process.env.NEXT_PUBLIC_BASE_URL}/procedures/${clinicId}/${id}`,
      { headers: getAuthHeaders() }
    );

    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to delete procedure with ID ${id}`
    );
  }
};

export const getProcedureWithDoctors = async (clinicId: string, id: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/procedures/${clinicId}/${id}/doctors`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch procedure with doctors for ID ${id}`
    );
  }
};

// --- Marketplace ---

export const getMarketplaceItems = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/marketplace/${clinicId}`,
      { headers: getAuthHeaders() }
    );

    console.log(response.data);
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch marketplace items"
    );
  }
};

// --- Lab Tests ---

export const createLabTest = async (labTestData: LabTestData) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/lab-tests`,
      labTestData,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to create lab test"
    );
  }
};

export const getLabTests = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/lab-tests/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to fetch lab tests"
    );
  }
};

export const getLabTestById = async (clinicId: string, id: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/lab-tests/${clinicId}/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch lab test with ID ${id}`
    );
  }
};

export const updateLabTest = async (
  clinicId: string,
  id: string,
  labTestData: Partial<LabTestData>
) => {
  try {
    const response = await axios.put(
      `${process.env.NEXT_PUBLIC_BASE_URL}/lab-tests/${clinicId}/${id}`,
      labTestData,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to update lab test with ID ${id}`
    );
  }
};

export const deleteLabTest = async (clinicId: string, id: string) => {
  try {
    const response = await axios.delete(
      `${process.env.NEXT_PUBLIC_BASE_URL}/lab-tests/${clinicId}/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to delete lab test with ID ${id}`
    );
  }
};

// --- Medical Team ---

export const getMedicalTeamByClinic = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch medical team"
    );
  }
};