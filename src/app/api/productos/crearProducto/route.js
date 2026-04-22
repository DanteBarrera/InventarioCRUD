import { supabase } from "@/lib/supabase";

export async function POST(request) {
    try {
        const body = await request.json();

        if (!body.nombre || body.precio === undefined) {
            return Response.json(
                { ok: false, mensaje: "El nombre y el precio son obligatorios" }, 
                { status: 400 }
            );
        }
        
        const objectPayload = {
            nombre: body.nombre,
            descripcion: body.descripcion || "",
            precio: body.precio,
            categoria: body.categoria || "sin categoria",
        };

        const { data, error } = await supabase
            .from("productos")
            .insert(objectPayload) 
            .select("*")
            .single();

        if (error) {
            console.error("Supabase Error:", error);
            return Response.json(
                { ok: false, mensaje: "Error al guardar en la BD", error: error.message }, 
                { status: 400 }
            );
        }

        return Response.json(
            { ok: true, mensaje: "Producto creado exitosamente", data: data }, 
            { status: 201 }
        );

    } catch (error) {
        console.error("Crasheo:", error.message);
        return Response.json(
            { ok: false, mensaje: "Error interno del servidor", error: error.message }, 
            { status: 500 }
        );
    }
}