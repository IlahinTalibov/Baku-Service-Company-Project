export interface IProductDetail {
  brand_id: number;
  category_id: number;
  color_id: number;
  country_id: number;
  cover_image: string;
  created_at: string;
  created_by: number;
  description: string;
  dimension: string;
  discount_price: number;
  id: number;
  images: number;
  model_code: string;
  most_sels: 1;
  name: string;
  price: number;
  product_group: string;
  slug: string;
  tracking_number: string;
  updated_at: string;
  updated_by: number;
  warehouse_id: number;
  weight: string;
  is_new:number;
  wishlist_status:boolean

}

export interface IProductInfo {
  key: string;
  info: string;
}

export interface IProduct {
  id: number;
  product_id: number;
  path: string;
  rank: number | null;
  is_visible: number;
  created_at: string;
  updated_at: string;
  color_id: number;
  cover_image: string;
  images: { path: string }[];
}

export interface IColor {
  color_id: number;
  name: string;
  color_code: string;
  product_id: number;
}

export interface IProductImg {
  color_id: number;
  created_at: string;
  id: number;
  is_visible: number;
  path: string;
  product_id: number;
  rank: string;
  updated_at: string;
}
