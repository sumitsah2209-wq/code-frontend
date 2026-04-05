import {
  loginSchema,
  resendOtpSchema,
  verifyAccountSchema,
} from "@/schema/auth.schema";
import * as yup from "yup";
import { IImage, ROLE } from "./global.types";

export interface ILogin {
  email: string;
  password: string;
}

export type ILoginInput = yup.InferType<typeof loginSchema>;

export type VerifyInput = yup.InferType<typeof verifyAccountSchema>;
export type ResendOtpInput = yup.InferType<typeof resendOtpSchema>;

export interface IUser {
  first_name: string;
  last_name: string;
  email: string;
  profile_image: IImage;
  role: ROLE;
  phone: string;
}
