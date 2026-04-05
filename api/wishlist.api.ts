import api from ".";

export const addToWishlist = async (productId: string) => {
  try {
    const response = await api.post("/wishlists", { productId });
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
