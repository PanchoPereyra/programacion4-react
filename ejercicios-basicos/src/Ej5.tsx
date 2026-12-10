import { useState } from 'react';

export function Compra() {
  interface Item {
    id: number;
    texto: string;
  }

  const [items, setItems] = useState<Item[]>([]);
  const [texto, setTexto] = useState('');

  const agregar = () => {
    if (texto.trim() === '') return;

    const nuevoItem = {
      id: Date.now(),
      texto: texto
    };

    setItems([...items, nuevoItem]);
    setTexto('');
  };

  const eliminar = (id: number) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <div className="mx-auto w-fit max-w-full rounded-xl border border-gray-200 p-6">
      <div className="mb-4 flex flex-wrap justify-center gap-2">
        <input 
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ej: yerba"
          className="border p-2 rounded"
        />
        <button 
          onClick={agregar}
          className="bg-green-500 border  border-teal-700 px-4 py-2 rounded text-white hover:bg-green-600 transition"
        >
          Agregar
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-center">No hay nada para comprar</p>
      ) : (
        <ul className="mx-auto w-fit list-disc space-y-2 pl-5">
          {items.map(item => (
            <li key={item.id} className="flex items-center gap-2">
              <span>{item.texto}</span>
              <button 
                onClick={() => eliminar(item.id)}
                className="bg-red-500 border border-red-700 px-2 py-0.5 text-sm text-white rounded hover:bg-red-600 transition"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}