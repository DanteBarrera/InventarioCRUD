import { supabase } from "@/lib/supabase";

export const obtenerProductos = async () => {
    try {
        const { data, error } = await supabase
            .from("productos")
            .select("*")
            .eq("activo", true)
            .order("creado_en", { ascending: false });
        if (error) {
            console.error("Error al obtener los productos:", error.message);
        }

        return data;
    } catch (error) {
        console.error("Error interno en productoService:", error.message);
    }
};

export const obtenerProductoPorId = async (id) => {
    try {
        const { data, error } = await supabase
            .from("productos")
            .select("*")
            .eq("id", id)
            .eq("activo", true)
            .single();

        if (error) {
            console.error(`Error al obtener el producto ${id}:`, error.message);
            return null;
        }

        return data;
    } catch (error) {
        console.error("Error interno en productoService:", error.message);
        return null;
    }
};