import './App.css'
import Contador from './Ej2'
import { Buscador } from './Ej6'
import { Compra } from './Ej5'
import { Conversion } from './Ej4'
import { MostrarOcultar } from './Ej3'
import { Oferta } from './Ej7'
import EjercicioUno from './Ej1'

function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <h1 className="mb-8 text-center text-4xl font-bold text-slate-900">
        Ejercicios básicos de React
      </h1>

      <div className="mx-auto grid max-w-3xl gap-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 1: Producto</h2>
          <EjercicioUno />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 2: Contador</h2>
          <Contador />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 3: Mostrar/Ocultar</h2>
          <div className="flex justify-center">
            <MostrarOcultar significado="JavaScript es un lenguaje de programación utilizado para crear interactividad en sitios web." />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 4: Conversión</h2>
          <div className="flex justify-center">
            <Conversion />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 5: Lista de compras</h2>
          <div className="flex justify-center">
            <Compra />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 6: Buscador</h2>
          <div className="flex justify-center">
            <Buscador />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Ejercicio 7: Oferta</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Oferta nombre="Auriculares" precio={25000} stock={5} oferta />
            <Oferta nombre="Teclado Mecánico" precio={85000} stock={12} oferta />
            <Oferta nombre="Mouse Inalámbrico" precio={42000} stock={0} oferta />
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
