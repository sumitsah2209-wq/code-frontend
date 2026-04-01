import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup.string().email().required("email is required"),
  password: yup.string().required("password is required"),
});

export const verifyAccountSchema = yup.object({
  email: yup.string().email().required("email is required"),
  otp: yup
    .string()
    .matches(/^\d{6}$/, "OTP must be exactly 6 digits")
    .required("OTP is required"),
});
export const resendOtpSchema = yup.object({
  email: yup.string().email().required("email is required"),
});
