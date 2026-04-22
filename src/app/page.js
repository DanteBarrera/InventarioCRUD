import Link from 'next/link';
import styles from './page.module.css';
import { obtenerProductos } from '@/services/productoService';
import BotonEliminar from '@/components/BotonEliminar';

export default async function InventarioPage() {
  const productos = await obtenerProductos();

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Inventario</h1>
          <p>Gestión de productos con asistencia de IA local</p>
        </div>
        <Link href="./productos/crearProductos" className={styles.btnPrimary}>
          + Nuevo Producto
        </Link>
      </header>

      <section className={styles.stats}>
        <div className={styles.statCard}>
          <span>Artículos en Inventario</span>
          <strong>{productos.length}</strong>
        </div>
      </section>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          {/* agrupar contenido de la tabla  */}
          <thead> 
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((prod) => (
              <tr key={prod.id}>
                   {/* con substring mostrar máximo 60 carácteres de la cadena  */}
                <td>
                  <div className={styles.productData}>
                    <strong>{prod.nombre}</strong>
                    <small>{prod.descripcion ? prod.descripcion.substring(0, 60) + '...' : 'Sin descripción'}</small>         
                    
                  </div>
                </td>
                <td>
                  <span className={styles.badge}>{prod.categoria || 'General'}</span>
                </td>
                 {/*Con toFIxed Poner dos decimales  */}
                <td className={styles.price}>${prod.precio.toFixed(2)}</td>  
                <td className={styles.actions}>
                  <Link href={`./productos/editarProductos/${prod.id}`} className={styles.editLink}>
                    Editar
                  </Link>
                  <BotonEliminar id={prod.id} className={styles.deleteBtn} />
                </td>
              </tr>
            ))}
            {productos.length === 0 && (
              <tr>
                <td colSpan="4" className={styles.empty}>
                  No hay productos registrados en el sistema.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}