export interface IImage {
  path: string;
  public_id: string;
  _id: string;
}

export enum ROLE {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
}
