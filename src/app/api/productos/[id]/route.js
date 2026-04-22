import { obtenerProductoPorId } from "@/services/productoService";

export async function GET(request, { params }) {
    try {
        const { id } = await params; 
        console.log("Buscando el producto con ID:", id); 
        if (!id || id === 'undefined') {
            return Response.json({ ok: false, mensaje: "ID inválido" }, { status: 400 });
        }

        const producto = await obtenerProductoPorId(id);

        if (!producto) {
            return Response.json(
                { ok: false, mensaje: "Producto no encontrado en la BD" }, 
                { status: 404 }
            );
        }

        return Response.json(
            { ok: true, data: producto }, 
            { status: 200 }
        );

    } catch (error) {
        console.error("Error al buscar producto por ID:", error.message);
        return Response.json(
            { ok: false, error: "Error interno del servidor" }, 
            { status: 500 }
        );
    }
}