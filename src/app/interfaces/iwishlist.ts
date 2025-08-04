export interface IWishlist {
  productIds: string[];
  products?: {
    _id: string;
    title: string;
    imageCover: string;
    price: number;
  }[];
}
