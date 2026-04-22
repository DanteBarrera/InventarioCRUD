import { supabase } from "@/lib/supabase";

export async function DELETE(request) {
    try {
        const body = await request.json();
        const { id } = body;
        
        if (!id) {
            return Response.json(
                { ok: false, mensaje: "El id  es necesario" },
                { status: 400 }
            );
        }

        const { data, error } = await supabase 
            .from("productos")
            .update({ activo: false })
            .eq("id", id)
            .select()
            .single();

        if (error) {
            return Response.json(
                { ok: false, mensaje: "Error al eliminar el producto", error: error.message },
                { status: 400 }
            );
        }

        return Response.json(
            { ok: true, mensaje: "Producto eliminado exitosamente", data: data },
            { status: 200 }
        );

    } catch (error) {
        return Response.json(
            { ok: false, mensaje: "Error interno en el servidor", error: error.message },
            { status: 500 }
        );
    }
}