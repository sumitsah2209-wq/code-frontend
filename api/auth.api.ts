/* eslint-disable @typescript-eslint/no-explicit-any */
import { ILogin, ResendOtpInput, VerifyInput } from "@/types/auth.types";
import api from ".";

//! mutation function
export const login = async (data: ILogin) => {
  try {
    const response = await api.post("/auth/login", data);
    console.log("response", response);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const logout = async () => {
  try {
    const response = await api.post("/auth/logout");
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const verifyAccount = async (data: VerifyInput) => {
  try {
    const response = await api.post("/auth/verify-otp", data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const resendOTP = async (data: ResendOtpInput) => {
  try {
    const response = await api.post("/auth/resend-otp", data);
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const getAllUsers = async () => {
  try {
    const response = await api.get("/users");
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};

export const getProfile = async () => {
  try {
    const response = await api.get("/auth/profile");
    return response.data;
  } catch (error: any) {
    throw error.response.data;
  }
};
