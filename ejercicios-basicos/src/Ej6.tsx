import { useState } from 'react';

export function Buscador() {
  const [busqueda, setBusqueda] = useState('');

  const lenguajes = ['JavaScript', 'Java', 'Python', 'C++', 'Ruby', 'TypeScript', 'PHP', 'Go'];

  const resultado = lenguajes.filter(function(l) {
    return l.toLowerCase().includes(busqueda.toLowerCase());
  });

  return (
    <div className="mx-auto w-fit max-w-full rounded-2xl border border-gray-200 p-6">
      <input 
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="border p-2 rounded mb-4"
      />

      <p className="mb-2 text-center">{resultado.length} resultados</p>

      <ul className="mx-auto w-fit list-disc pl-5">
        {resultado.map((lenguaje) => (
          <li key={lenguaje}>{lenguaje}</li>
        ))}
      </ul>
    </div>
  );
}