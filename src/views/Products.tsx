import { Link } from "react-router-dom";
import { getProducts } from "../services/ProductService";

// eslint-disable-next-line react-refresh/only-export-components
export async function loader() {
  const products = await getProducts();
  console.log(products);

  return {};
}

export default function Products() {
  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-4xl font-black text-slate-500">Productos</h2>
        <Link
          to="productos/nuevo"
          className="rounded bg-blue-700 p-3 text-md font-bold text-white shadow-sm hover:bg-blue-600 duration-300"
        >
          Agregar Producto
        </Link>
      </div>
    </>
  );
}
