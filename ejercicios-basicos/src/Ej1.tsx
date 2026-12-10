interface ProductoProps {
  nombre: string;
  precio: number;
  stock: number;
  descripcion: string;
}

export function Producto({
  nombre,
  precio,
  stock,
  descripcion,
}: ProductoProps) {
  return (
    <article className="w-48 cursor-pointer rounded-xl border border-slate-300 bg-white p-5 text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:border-emerald-500 hover:bg-emerald-50 hover:shadow-lg">
      <h3 className="font-bold">{nombre}</h3>
      <p className="text-emerald-700">${precio}</p>
      <p>{descripcion}</p>
      <p>Stock: {stock}</p>
      {stock === 0 && (
        <p className="font-semibold text-red-500">Sin stock</p>
      )}
    </article>
  );
}

export default function EjercicioUno() {
  const productos: ProductoProps[] = [
    {
      nombre: "Teclado Mecánico",
      precio: 85000,
      stock: 12,
      descripcion: "Switches táctiles y retroiluminación blanca.",
    },
    {
      nombre: "Mouse Inalámbrico",
      precio: 42000,
      stock: 0,
      descripcion: "Sensor óptico de alta precisión y agarre ergonómico.",
    },
    {
      nombre: "Auriculares USB",
      precio: 63000,
      stock: 5,
      descripcion: "Sonido estéreo y micrófono con cancelación de ruido.",
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4">
        {productos.map((item) => (
          <Producto key={item.nombre} {...item} />
        ))}
    </div>
  );
}