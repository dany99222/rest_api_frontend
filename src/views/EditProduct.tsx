import {
  Link,
  Form,
  useActionData,
  type ActionFunctionArgs,
  redirect,
  type LoaderFunctionArgs,
} from "react-router-dom";
import ErrorMesage from "../components/ErrorMesage";
import { addProduct } from "../services/ProductService";

// eslint-disable-next-line react-refresh/only-export-components
export async function loader({ params }: LoaderFunctionArgs) {
  console.log(params.id);

  return {};
}

// eslint-disable-next-line react-refresh/only-export-components
export async function action({ request }: ActionFunctionArgs) {
  //Recuperar los datos de los campos que ingreso el usuario
  const data = Object.fromEntries(await request.formData());

  let error = "";
  if (Object.values(data).includes("")) {
    error = "Todos los campos son obligatorios";
  }
  if (error.length) {
    return error;
  }
  await addProduct(data);

  // Redireccionamos a la pagina principal
  return redirect("/");
}

export default function EditProduct() {
  const error = useActionData() as string;

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between ">
        <h2 className="text-4xl font-black text-slate-500">Editar Producto</h2>
        <Link
          to="/"
          className="w-1/2 mt-5 md:mt-0  sm:w-auto rounded bg-blue-700 p-3 text-md font-bold text-white shadow-sm hover:bg-blue-600 duration-300"
        >
          Volver
        </Link>
      </div>

      {error && <ErrorMesage>{error}</ErrorMesage>}

      <Form className="mt-10" method="POST">
        <div className="mb-4">
          <label className="text-gray-800" htmlFor="name">
            Nombre Producto:
          </label>
          <input
            id="name"
            type="text"
            className="mt-2 block w-full p-3 bg-gray-50"
            placeholder="Nombre del Producto"
            name="name"
          />
        </div>
        <div className="mb-4">
          <label className="text-gray-800" htmlFor="price">
            Precio:
          </label>
          <input
            id="price"
            type="number"
            className="mt-2 block w-full p-3 bg-gray-50"
            placeholder="Precio Producto. ej. 200, 300"
            name="price"
          />
        </div>
        <input
          type="submit"
          className="mt-5 w-full bg-blue-600 duration-300  hover:bg-blue-700 p-2 text-white font-bold text-lg cursor-pointer rounded"
          value="Registrar Producto"
        />
      </Form>
    </>
  );
}
