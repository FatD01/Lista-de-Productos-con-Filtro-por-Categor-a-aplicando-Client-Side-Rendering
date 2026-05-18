'use client';
import { useState, useEffect } from 'react';

export default function CSRPage() {
  const [hora, setHora] = useState('');
  useEffect(() => { setHora(new Date().toLocaleTimeString()); }, []);
  
  return (
    <main className="p-8">
      <h1>Ejercicio 2: CSR</h1>
      <p>Hora actual: {hora || 'Cargando...'}</p>
      <button onClick={() => setHora(new Date().toLocaleTimeString())} className="bg-blue-500 text-white p-2">Actualizar</button>
    </main>
  );
}