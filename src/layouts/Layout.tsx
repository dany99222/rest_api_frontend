import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header className="bg-blue-900">
        <div className="mx-auto max-w-7xl py-10">
          <h1 className="text-4xl font-extrabold text-white text-center">
            Administrador de Productos
          </h1>
        </div>
      </header>

      <main className="mt-11 mx-auto max-w-4xl shadow-lg p-10 bg-white">
        <Outlet />
      </main>
    </>
  );
}
