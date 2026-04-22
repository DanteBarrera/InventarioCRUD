# Inventario con agente de IA Local

Este proyecto consiste en una aplicación web full-stack para la gestión de inventarios que integra generación de datos asistida por Inteligencia Artificial, ejecutada de forma local.

## Tecnologías Utilizadas

* **Frontend:** Next.js, React, CSS.
* **Backend:** Next.js 
* **Base de Datos:** Supabase (PostgreSQL).
* **Inteligencia Artificial:** Ollama (Modelo: `llama3.2:1b`).

## Características Principales del proyectpto 

1. **CRUD Completo:** Creación, lectura, actualización y eliminación de productos.
2. **Soft Delete:** Eliminación lógica de registros (pasado de true a false) para mantener la integridad de la base de datos, de manera que se puede mantener un historial.
3. **Generación con IA:** Autocompletado de nombre, descripción y precio sugerido a partir de una idea escrita por el usuario

## Requisitos Previos

Antes de ejecutar este proyecto, asegúrate de tener instalado:
* [Node.js](https://nodejs.org/)
* [Ollama](https://ollama.com/) 

El modelo Llama se descarga ejecutando el siguiente comando en terminal:
ollama run llama3.2:1b

##Configuración e Instalación

1. **Clonar el repositorio y entrar a la carpeta:**
   git clone <url del repositorio>
   cd <nombre de la carpeta>

2. **Instalar las dependencias:**
   npm install

3. **Configurar las variables de entorno:**
   Entra al a scr/lib/supabse.js y pon las llaves de supabase (url de supabase y anon_key)

4. **Ejecutar el servidor de desarrollo:**
   
   npm run dev

   Finalmente abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación, también que tienes que abirto ollama con el llama 3.2:b.
   Al generar tarda un poco la IA.