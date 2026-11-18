import { MallStoreArea } from "../components/MallMapV1"
import { IUser } from '../shared/model/user.model';
export type Product = {
  id: number,
  name: string,
  price: number,
  stock: number,
  active: boolean,
  storeId: Store['id'],
  imageUrl: string
}
export type Store = {
  id: number,
  name: string
  address: string
  active: boolean,
  imageUrl: string,
  products: Product[]
}
export type User = {

}
export interface FeaturedSection {
  id: string;
  title: string;
  products: Product[];
  linkText?: string;
}
export type CartItem = {
  product: Product;
  quantity: number;
};

export type Cart = {
  items: CartItem[];
};
export type MallMapConfig = {
  id: number;
  name: string;
  image: string;
  stores: MallStoreArea[];
};
export interface IOrder {
  id?: number;
  createdDate?: string; // viene como ISO string
  total?: number;
  user?: IUser;
  items?: IOrderItem[];
}
export interface IOrderItem {
  id?: number;
  quantity?: number;
  price?: number;
  product?: IProduct;
}
export interface IProduct {
  id?: number;
  name?: string;
  price?: number;
}