export interface Iproduct {
  id: number;
  title: string;
  description: string;
  price: number;
  quantity: number;
  sku: string;
  image: string;
  category: {
    id: number;
    title: string;
    description: string;
    logo: string;
  };
}

export interface IcartProduct {
  productId: number;
  productQuantity?: number;
}
