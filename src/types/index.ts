import { array, boolean, number, object, string, type InferOutput} from "valibot";

export const DraftProductSchema = object({
  name: string(),
  price: number(),
});

export const productSchema = object({
  id: number(),
  name: string(),
  price: number(),
  availability: boolean(),
});

export const ProductsSchema = array(productSchema)
export type Product = InferOutput<typeof productSchema>
