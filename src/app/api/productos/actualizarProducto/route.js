import { supabase } from "@/lib/supabase";

export async function PUT(request) {
    try{
        const body = await request.json();
        const {id, ...updates} = body;
        
        if(!id){
            return Response.json({ok : false, error: "Id necesario"})
        }

        const {data, error} = await supabase 
                                .from("productos")
                                .update(updates)
                                .eq("id",id)
                                .select()
                                .single()
        if (error) {
            return Response.json(
                { ok: false, mensaje: "Error al actualizar el producto", error: error.message },
                { status: 400 }
            );
        }
        return Response.json({ok : true})
        } catch (error) {
        return Response.json(
            { ok: false, mensaje: "Error interno en el servidor", error: error.message },
        );
    }
}