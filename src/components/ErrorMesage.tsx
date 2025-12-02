import type { PropsWithChildren } from "react";

export default function ErrorMesage({ children }: PropsWithChildren) {
  return (
    <div className="m-5 text-center bg-red-600 text-white font-bold p-3 uppercase">
      {children}
    </div>
  );
}
