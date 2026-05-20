export interface IProduct {
  id: number;
  name: string;
  price: number;
  quantity: number;
  imgUrl: string;
  categoryId: number;
  description: string;
  isNew: boolean;
  isBought: boolean;
  rating?: number;
  reviewCount?: number;
  brand?: string;
  discount?: number;      // percentage discount
  tags?: string[];
}
