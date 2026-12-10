interface OfertaProps {
  nombre: string;
  precio: number;
  stock: number;
  oferta?: boolean;
}

export function Oferta(props: OfertaProps) {
  return (
    <div className="w-48 cursor-pointer rounded-xl border border-slate-300 bg-white p-5 text-center shadow-sm
                 transition-all duration-300 ease-out
                 hover:bg-emerald-50 hover:border-emerald-500 hover:scale-105 hover:-translate-y-1 hover:shadow-lg">
      <h2 className="font-bold">{props.nombre}</h2>

      {props.oferta && <p className="text-red-500 font-semibold">¡Oferta!</p>}

      <p>${props.precio}</p>

      {props.stock > 0 ? (
        <p>Stock: {props.stock}</p>
      ) : (
        <p className="text-gray-400">Sin stock</p>
      )}
    </div>
  );
}