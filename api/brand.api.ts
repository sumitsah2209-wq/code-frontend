import api from ".";

// query function
export const getBrands = async () => {
  try {
    const response = await api.get("/brands");
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
