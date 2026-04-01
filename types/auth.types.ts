import {
  loginSchema,
  resendOtpSchema,
  verifyAccountSchema,
} from "@/schema/auth.schema";
import * as yup from "yup";

export interface ILogin {
  email: string;
  password: string;
}

export type ILoginInput = yup.InferType<typeof loginSchema>;

export type VerifyInput = yup.InferType<typeof verifyAccountSchema>;
export type ResendOtpInput = yup.InferType<typeof resendOtpSchema>;
