import { postPromptOllama } from "@/services/CallOllamaService";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const body = await request.json();
        
        if (!body.descripcion) {
            return  NextResponse.json(
                { ok: false, mensaje: "La descripción es requerida" }, 
                { status: 400 }
            );
        }

        const result = await postPromptOllama(body.descripcion);
        const productoGenerado = JSON.parse(result.message.content);

        return NextResponse.json(
            { ok: true, data: productoGenerado },
            { status: 200 }
        );

    } catch (error) {
        console.error("Error en IA:", error);
        return NextResponse.json(
            { ok: false, mensaje: "Falló la generación con Ollama", error: error.message }, 
            { status: 500 }
        );
    }
}