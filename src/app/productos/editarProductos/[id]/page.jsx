'use client'; 

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import styles from '../../crearProductos/crear.module.css'; 

export default function EditarProductoPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params; 

  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: 0,
    categoria: ''
  });

  useEffect(() => {
    const cargarProducto = async () => {
      try {
        const res = await fetch(`/api/productos/${id}`);
        
        if (!res.ok) {
            console.error("No se encontró la ruta GET del producto");
            alert("Error 404: No se encontró la API del producto.");
            router.push('/');
            return;
        }

        const result = await res.json();
        
        if (result.ok) {
          setFormData({
            nombre: result.data.nombre,
            descripcion: result.data.descripcion,
            precio: result.data.precio,
            categoria: result.data.categoria
          });
        } else {
          alert("No se encontró el producto en la BD");
          router.push('/');
        }
      } catch (error) {
        console.error("Error al cargar:", error);
      } finally {
        setLoading(false);
      }
    };
    
    cargarProducto();
  }, [id, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/productos/actualizarProducto', {
        method: 'PUT',
        body: JSON.stringify({ id: id, ...formData }),
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (res.ok) {
        router.push('/');
        router.refresh();
      } else {
        alert(`Error al actualizar (${res.status}). Revisa la consola.`);
      }
    } catch (error) {
      console.error("Error al actualizar:", error);
    }
  };

  if (loading) {
    return <p style={{ textAlign: 'center', marginTop: '3rem' }}>Cargando datos del producto...</p>;
  }

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <h1>Editar Producto</h1>
        <p>Modifica los detalles de este artículo.</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>
            Nombre del Producto
            <input 
              className={styles.input}
              type="text" 
              value={formData.nombre}
              onChange={(e) => setFormData({...formData, nombre: e.target.value})}
              required
            />
          </label>

          <label className={styles.label}>
            Descripción
            <textarea 
              className={styles.input}
              value={formData.descripcion}
              onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
              required
            />
          </label>

          <div className={styles.row}>
            <label className={styles.label}>
              Precio
              <input 
                className={styles.input}
                type="number" 
                value={formData.precio}
                onChange={(e) => setFormData({...formData, precio: Number(e.target.value)})}
                required
              />
            </label>
            <label className={styles.label}>
              Categoría
              <input 
                className={styles.input}
                type="text" 
                value={formData.categoria}
                onChange={(e) => setFormData({...formData, categoria: e.target.value})}
              />
            </label>
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={() => router.back()} className={styles.btnCancel}>
              Cancelar
            </button>
            <button type="submit" className={styles.btnSave}>
              Actualizar Producto
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}