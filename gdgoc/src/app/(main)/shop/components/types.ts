export type Product = {
  product_id: string;
  name: string;
  description: string | null;
  price: number;
  type: string | null;
  is_out_of_stock: boolean | null;
  created_at: string;
  image_path?: string | null;
  visible: boolean | null;
};

export type EditFormState = {
  name: string;
  description: string;
  price: string;
  type: string;
  visible: "true" | "false";
};
