import  { Ollama } from "ollama";

const ollama = new Ollama();
const llama = 'llama3.2:1b'; 

export const postPromptOllama = async (descripcionUsuario) => {
    const promptMaestro = `
    Genera un producto con base en la siguiente descripción:
    "${descripcionUsuario}"
    
    Devuelve el resultado en formato JSON mínimo con exactamente estas tres llaves:
    - nombre
    - descripcion
    - precio (como número)
    `;

    const response = await ollama.chat({
        model: llama,
        messages: [{ role: "user", content: promptMaestro }], 
        format: 'json',
        stream: false   //cCon esto puedo mostrar el texto mientras se genera;
    });

    return response;
}