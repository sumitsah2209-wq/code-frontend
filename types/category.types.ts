import { IImage } from "./global.types";

export interface ICategory {
  _id: string;
  name: string;
  description: string;
  image: IImage;
}
