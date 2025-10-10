import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import * as serviceApi from "@/app/services/service";

// --- Type Definitions ---

// TODO: Define these types more accurately based on the actual API response.
export interface ProductData {
  id?: string; // Optional for new products
  clinicId: string;
  productName: string;
  description: string;
  department: string[];
  productStatus: boolean;
  cost: number;
  availableStock: number;
  prescription: boolean;
  unitType: string;
  vat: number;
  vatIncluded: boolean;
  images: string[];
  features: string[];
  keyIngredients: string[];
  guidelines: string[];
  preProcedure: string[];
  postProcedure: string[];
}

export interface ProcedureData {
  id: string;
  clinicId: string;
  name: string;
  [key: string]: any;
}

export interface LabTestData {
  id: string;
  clinicId: string;
  name: string;
  [key: string]: any;
}

export interface ServiceState {
  products: ProductData[];
  procedures: ProcedureData[];
  marketplaceItems: any[];
  labTests: LabTestData[];
  selectedItem: ProductData | ProcedureData | LabTestData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ServiceState = {
  products: [],
  procedures: [],
  marketplaceItems: [],
  labTests: [],
  selectedItem: null,
  status: "idle",
  error: null,
};

// --- Async Thunks ---

// Helper to create thunks
const createServiceThunk = (
  type: string,
  apiCall: (...args: any[]) => Promise<any>
) => {
  return createAsyncThunk(type, async (args: any, { rejectWithValue }) => {
    try {
      const response = await apiCall(...(Array.isArray(args) ? args : [args]));
      return response;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  });
};

// Product Thunks
export const fetchProducts = createServiceThunk(
  "service/fetchProducts",
  serviceApi.getProducts
);
export const addProduct = createServiceThunk(
  "service/addProduct",
  serviceApi.createProduct
);
export const editProduct = createServiceThunk("service/editProduct", (params) =>
  serviceApi.updateProduct(params.clinicId, params.id, params.data)
);
export const removeProduct = createAsyncThunk(
  "service/removeProduct",
  async (
    { clinicId, id }: { clinicId: string; id: string },
    { rejectWithValue }
  ) => {
    try {
      await serviceApi.deleteProduct(clinicId, id);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Procedure Thunks
export const fetchProcedures = createServiceThunk(
  "service/fetchProcedures",
  serviceApi.getProcedures
);
export const addProcedure = createServiceThunk(
  "service/addProcedure",
  serviceApi.createProcedure
);
export const editProcedure = createServiceThunk(
  "service/editProcedure",
  (params) =>
    serviceApi.updateProcedure(params.clinicId, params.id, params.data)
);
export const removeProcedure = createAsyncThunk(
  "service/removeProcedure",
  async (
    { clinicId, id }: { clinicId: string; id: string },
    { rejectWithValue }
  ) => {
    try {
      await serviceApi.deleteProcedure(clinicId, id);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Lab Test Thunks
export const fetchLabTests = createServiceThunk(
  "service/fetchLabTests",
  serviceApi.getLabTests
);
export const addLabTest = createServiceThunk(
  "service/addLabTest",
  serviceApi.createLabTest
);
export const editLabTest = createServiceThunk("service/editLabTest", (params) =>
  serviceApi.updateLabTest(params.clinicId, params.id, params.data)
);
export const removeLabTest = createAsyncThunk(
  "service/removeLabTest",
  async (
    { clinicId, id }: { clinicId: string; id: string },
    { rejectWithValue }
  ) => {
    try {
      await serviceApi.deleteLabTest(clinicId, id);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// Marketplace Thunk
export const fetchMarketplaceItems = createServiceThunk(
  "service/fetchMarketplaceItems",
  serviceApi.getMarketplaceItems
);

// --- Slice ---

const serviceSlice = createSlice({
  name: "service",
  initialState,
  reducers: {
    setSelectedItem(state, action: PayloadAction<any | null>) {
      state.selectedItem = action.payload;
    },
    resetServiceState(state) {
      Object.assign(state, initialState);
    },
  },
  extraReducers: (builder) => {
    builder
      // Product Cases
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        const data = action.payload?.data || action.payload;
        state.products = Array.isArray(data) ? data : [];
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      .addCase(addProduct.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.status = "succeeded";
        const newItem = action.payload?.data || action.payload;
        state.products.push(newItem);
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(removeServiceItem.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(removeServiceItem.fulfilled, (state, action) => {
        state.status = "succeeded";
        const { type, id } = action.payload;

        if (type === "product") {
          state.products = state.products.filter((p) => p.id !== id);
        } else if (type === "procedure") {
          state.procedures = state.procedures.filter((p) => p.id !== id);
        } else if (type === "labTest") {
          state.labTests = state.labTests.filter((lt) => lt.id !== id);
        }

        // Always also clean up marketplace items
        state.marketplaceItems = state.marketplaceItems.filter(
          (item) => item.id !== id
        );
      })
      .addCase(removeServiceItem.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      .addCase(editProduct.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        state.status = "succeeded";
        const updatedItem = action.payload?.data || action.payload;
        const index = state.products.findIndex((p) => p.id === updatedItem.id);
        if (index !== -1) {
          state.products[index] = updatedItem;
        }
      })
      .addCase(editProduct.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      .addCase(removeProduct.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = state.products.filter((p) => p.id !== action.payload);
        state.marketplaceItems = state.marketplaceItems.filter(
          (item) => item.id !== action.payload
        );
      })
      .addCase(removeProduct.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      // Procedure Cases
      .addCase(fetchProcedures.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProcedures.fulfilled, (state, action) => {
        state.status = "succeeded";
        const data = action.payload?.data || action.payload;
        state.procedures = Array.isArray(data) ? data : [];
      })
      .addCase(fetchProcedures.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      .addCase(addProcedure.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(addProcedure.fulfilled, (state, action) => {
        state.status = "succeeded";
        const newItem = action.payload?.data || action.payload;
        state.procedures.push(newItem);
      })
      .addCase(addProcedure.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      .addCase(editProcedure.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(editProcedure.fulfilled, (state, action) => {
        state.status = "succeeded";
        const updatedItem = action.payload?.data || action.payload;
        const index = state.procedures.findIndex(
          (p) => p.id === updatedItem.id
        );
        if (index !== -1) {
          state.procedures[index] = updatedItem;
        }
      })
      .addCase(editProcedure.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      .addCase(removeProcedure.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(removeProcedure.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.procedures = state.procedures.filter(
          (p) => p.id !== action.payload
        );
        state.marketplaceItems = state.marketplaceItems.filter(
          (item) => item.id !== action.payload
        );
      })
      .addCase(removeProcedure.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      // Lab Test Cases
      .addCase(fetchLabTests.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchLabTests.fulfilled, (state, action) => {
        state.status = "succeeded";
        const data = action.payload?.data || action.payload;
        state.labTests = Array.isArray(data) ? data : [];
      })
      .addCase(fetchLabTests.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      .addCase(addLabTest.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(addLabTest.fulfilled, (state, action) => {
        state.status = "succeeded";
        const newItem = action.payload?.data || action.payload;
        state.labTests.push(newItem);
      })
      .addCase(addLabTest.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      .addCase(editLabTest.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(editLabTest.fulfilled, (state, action) => {
        state.status = "succeeded";
        const updatedItem = action.payload?.data || action.payload;
        const index = state.labTests.findIndex(
          (lt) => lt.id === updatedItem.id
        );
        if (index !== -1) {
          state.labTests[index] = updatedItem;
        }
      })
      .addCase(editLabTest.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      .addCase(removeLabTest.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(removeLabTest.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.labTests = state.labTests.filter(
          (lt) => lt.id !== action.payload
        );
        state.marketplaceItems = state.marketplaceItems.filter(
          (item) => item.id !== action.payload
        );
      })
      .addCase(removeLabTest.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      // Marketplace Cases
      .addCase(fetchMarketplaceItems.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(
        fetchMarketplaceItems.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.status = "succeeded";
          const responseData = action.payload?.data?.data;

          if (responseData) {
            const products =
              responseData.products?.map((p: any) => ({
                id: `product-${p.id}`,
                name: p.productName,
                price: p.cost,
                status: p.productStatus ? "Available" : "Unavailable",
                type: "Product",
                images: p.images, // Ensure images are mapped
                originalItem: p,
              })) || [];

            const procedures =
              responseData.procedures?.map((p: any) => ({
                id: `procedure-${p.id}`,
                name: p.procedureName,
                price: p.procedureCost,
                status: p.serviceStatus ? "Available" : "Unavailable",
                type: "Procedure",
                images: p.images, // Ensure images are mapped
                originalItem: p,
              })) || [];

            const labTests =
              responseData.labTests?.map((lt: any) => ({
                id: `labTest-${lt.id}`,
                name: lt.testName,
                price: lt.testCost,
                status: lt.testStatus ? "Available" : "Unavailable",
                type: "Lab Test",
                images: lt.images, // Ensure images are mapped
                originalItem: lt,
              })) || [];

            state.marketplaceItems = [...products, ...procedures, ...labTests];
          } else {
            state.marketplaceItems = [];
          }
        }
      )
      .addCase(fetchMarketplaceItems.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const removeServiceItem = createAsyncThunk(
  "service/removeItem",
  async (
    {
      type,
      clinicId,
      id,
    }: {
      type: "product" | "procedure" | "labTest";
      clinicId: string;
      id: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const numericId = id.split("-").pop();
      if (!numericId) {
        throw new Error(`Invalid ID format: ${id}`);
      }
      switch (type) {
        case "product":
          await serviceApi.deleteProduct(clinicId, numericId);
          break;
        case "procedure":
          await serviceApi.deleteProcedure(clinicId, numericId);
          break;
        case "labTest":
          await serviceApi.deleteLabTest(clinicId, numericId);
          break;
        default:
          throw new Error("Unknown service type");
      }
      return { type, id }; // Return original prefixed ID for the reducer
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const { setSelectedItem, resetServiceState } = serviceSlice.actions;
export default serviceSlice.reducer;
