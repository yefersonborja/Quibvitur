# Quibvitur Mobile - MVP Frontend

Este repositorio contiene el código fuente para el MVP (Minimum Viable Product) de **Quibvitur Mobile**, una aplicación frontend de turismo y comunidad para la región del Chocó, Colombia.

La aplicación está construida enteramente en el frontend, utilizando **LocalStorage** para la persistencia de datos y un estado en memoria para simular una experiencia de usuario dinámica y completa sin necesidad de un backend.

## Stack Tecnológico

- **Framework:** React 19 con Vite
- **Manejo de Estado:** Zustand
- **Enrutamiento:** React Router DOM
- **UI y Estilos:** Tailwind CSS
- **Iconos:** Lucide React

## Funcionalidades Implementadas

- **Autenticación Local:** Flujo completo de registro e inicio de sesión con persistencia en LocalStorage.
- **Feed de Inicio (Estilo Instagram):** Scroll vertical de publicaciones ("zonas capturadas") con autor, imagen, descripción y acciones (like, comentar).
- **Explorar Destinos:** Catálogo de destinos turísticos con buscador y una página de detalle completa para cada uno.
- **Capturar Zona:** Formulario para crear nuevas publicaciones, simulando la subida de fotos y la obtención de geolocalización.
- **Chats por Zona (Estilo WhatsApp):** Lista de chats simulados por zona geográfica, con una pantalla de conversación individual que simula el envío y recepción de mensajes.
- **Perfil de Usuario:** Página de perfil que muestra la información del usuario, estadísticas simuladas y un botón para cerrar sesión.
- **Navegación Mobile-First:** Interfaz optimizada para dispositivos móviles con una barra de navegación inferior (Bottom Tab Bar).

## Cómo Empezar

Sigue estos pasos para levantar el entorno de desarrollo local.

### Prerrequisitos

- Node.js (versión 18.x o superior)
- npm (o pnpm/yarn)

### Instalación

1.  **Clona el repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    ```

2.  **Navega al directorio del proyecto:**
    ```bash
    cd quibvitur-mobile
    ```

3.  **Instala las dependencias:**
    ```bash
    npm install
    ```

### Ejecución

1.  **Inicia el servidor de desarrollo de Vite:**
    ```bash
    npm run dev
    ```

2.  **Abre tu navegador:**
    Abre la URL que aparece en la terminal (generalmente `http://localhost:5173`).

## Flujo de Prueba Recomendado

1.  **Crea una cuenta:** En la pantalla de Login, haz clic en "Regístrate" y crea un nuevo usuario. Serás redirigido a la pantalla de inicio.
2.  **Explora los destinos:** Ve a la pestaña "Explorar" para ver la lista de destinos. Haz clic en una tarjeta para ver su detalle.
3.  **Captura una Zona:** Usa el botón central "Capturar" para crear una nueva publicación. Rellena el formulario y publícala.
4.  **Revisa el Feed:** Vuelve a la pestaña "Inicio". Tu nueva publicación debería aparecer en la parte superior del feed.
5.  **Chatea:** Ve a la pestaña "Chats", entra en una de las zonas y envía un mensaje para ver la simulación de respuesta.
6.  **Cierra Sesión:** En la pestaña "Perfil", haz clic en "Cerrar Sesión" para volver a la pantalla de Login.
