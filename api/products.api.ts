import api from ".";

// query function
export const getAllProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const getFeaturedProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const getNewArrivals = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const getProductById = async (id: string) => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
