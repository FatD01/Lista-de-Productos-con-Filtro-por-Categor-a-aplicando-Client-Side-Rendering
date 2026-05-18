'use client';

import { useState, useEffect } from 'react';

// Definimos una interface
interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
}

const productosIniciales: Producto[] = [
  { id: 1, nombre: 'Laptop Gamer', categoria: 'Electronica', precio: 1200 },
  { id: 2, nombre: 'Silla de Oficina', categoria: 'Hogar', precio: 150 },
  { id: 3, nombre: 'Audífonos Bluetooth', categoria: 'Electronica', precio: 80 },
  { id: 4, nombre: 'Cafetera Pro', categoria: 'Hogar', precio: 200 },
  { id: 5, nombre: 'Monitor 4K', categoria: 'Electronica', precio: 400 },
];

export default function TareaPage() {
  // Aquí le decimos a useState que manejará un arreglo de tipo Producto: <Producto[]>
  const [productos, setProductos] = useState<Producto[]>([]); 
  const [filtro, setFiltro] = useState<string>('Todos');

  useEffect(() => {
    setProductos(productosIniciales);
  }, []);

  const filtrarCategoria = (cat: string) => {
    setFiltro(cat);
    if (cat === 'Todos') {
      setProductos(productosIniciales);
    } else {
      const filtrados = productosIniciales.filter(p => p.categoria === cat);
      setProductos(filtrados);
    }
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Lista de Productos con Filtro</h1>
      
      <div className="flex gap-2 mb-6">
        {['Todos', 'Electronica', 'Hogar'].map((cat) => (
          <button
            key={cat}
            onClick={() => filtrarCategoria(cat)}
            className={`px-4 py-2 rounded ${filtro === cat ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul className="space-y-2">
        {productos.map((p) => (
          <li key={p.id} className="p-4 border rounded shadow-sm flex justify-between">
            <span>{p.nombre} ({p.categoria})</span>
            <span className="font-bold">S/{p.precio}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}