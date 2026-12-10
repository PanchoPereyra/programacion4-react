import './App.css'
import Contador from './Ej2'
import { Buscador } from './Ej6'
import { Compra } from './Ej5'
import { Conversion } from './Ej4'
import { MostrarOcultar } from './Ej3'
import { Oferta } from './Ej7'
import { Producto } from './Ej1'

function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <h1 className="mb-8 text-center text-4xl font-bold text-slate-900">
        Ejercicios básicos de React
      </h1>

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 1: Producto</h2>
          <Producto
            nombre="Yerba mate"
            precio={4500}
            stock={12}
            descripcion="Yerba mate tradicional"
          />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 2: Contador</h2>
          <Contador />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 3: Mostrar/Ocultar</h2>
          <MostrarOcultar significado="JavaScript es un lenguaje de programación utilizado para crear interactividad en sitios web." />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 4: Conversión</h2>
          <Conversion />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 5: Lista de compras</h2>
          <Compra />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 6: Buscador</h2>
          <Buscador />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-2">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 7: Oferta</h2>
          <Oferta nombre="Auriculares" precio={25000} stock={5} oferta />
        </section>
      </div>
    </main>
  )
}

export default App
