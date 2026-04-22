'use client';
import { useRouter } from 'next/navigation';

export default function BotonEliminar({ id, className }) {
  const router = useRouter();

  const handleEliminar = async () => {
    const confirmar = window.confirm("¿Estás seguro de que quieres eliminar este producto?");
    if (!confirmar) return;

    try {
      const res = await fetch('/api/productos/eliminarProducto', {
        method: 'DELETE',
        body: JSON.stringify({ id: id }),
        headers: { 'Content-Type': 'application/json' }
      });

      if (res.ok) {
        router.refresh(); 
      } else {
        alert("Hubo un error al intentar eliminar.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <button onClick={handleEliminar} className={className}>
      Eliminar
    </button>
  );
}