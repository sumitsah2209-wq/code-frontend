import { IBrand } from "./brand.types";
import { ICategory } from "./category.types";
import { IImage } from "./global.types";

export interface IProduct {
  _id: string;
  name: string;
  description: string;
  price: string;
  stock: number;
  category?: ICategory;
  brand?: IBrand;
  cover_image: IImage;
  images?: IImage[];
}
