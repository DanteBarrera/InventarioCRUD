'use client'; 
import { useState } from 'react';
import { useRouter } from 'next/navigation'; //cambiar de paáginas sin reload
import styles from './crear.module.css';

export default function CrearProductoPage() {
  const router = useRouter();
  const [loadingIA, setLoadingIA] = useState(false);
  
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: 0,
    categoria: ''
  });

  const generarConIA = async () => {
    if (!formData.descripcion) {
      alert("Por favor, escribe una idea en la descripción primero.");
      return;
    }

    setLoadingIA(true);
    try {
      const res = await fetch('/api/IA/generar-producto', {
        method: 'POST',
        body: JSON.stringify({ descripcion: formData.descripcion }),
        headers: { 'Content-Type': 'application/json' }
      });

      if (!res.ok) {
        const errorText = await res.text(); 
        console.error("El servidor falló. Respuesta cruda:", errorText);
        alert(`Error del servidor (${res.status}). Revisa la consola (F12).`);
        setLoadingIA(false);
        return;
      }

      const result = await res.json();
      if (result.ok) {
        setFormData({
            ...formData,
            nombre: result.data.nombre || '',
            descripcion: result.data.descripcion || '',
            precio: result.data.precio || 0
          });
      }
    } catch (error) {
      console.error("Error con la IA:", error);
    } finally {
      setLoadingIA(false);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/productos/crearProducto', {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (res.ok) {
        router.push('/'); 
        router.refresh();
      }
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <h1 className={styles.title}>Nuevo Producto</h1>
        <p className={styles.subtitle}>Escribe una idea y deja que la IA se encargue del resto.</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>
            Idea o Descripción Breve
            <textarea 
              className={styles.input}
              value={formData.descripcion}
              onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
              placeholder="Ej: Café artesanal de Veracruz"
              required
            />
          </label>

          <button 
            type="button" 
            onClick={generarConIA} 
            className={styles.btnIA}
            disabled={loadingIA}
          >
            {loadingIA ? 'Generando...' : 'Generar con IA'}
          </button>

          <hr className={styles.separator} />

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

          <div className={styles.row}>
            <label className={styles.label}>
              Precio Sugerido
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
              Guardar Producto
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}