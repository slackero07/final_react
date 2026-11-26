# El Rincón del Reinicio

Proyecto final integrador de React JS: e-commerce de tecnología desarrollado con Vite, React, Firebase y Firestore.

## Descripción

El Rincón del Reinicio es una tienda online de productos tecnológicos. Permite visualizar productos, consultar detalles, buscar, paginar, usar un carrito y administrar el catálogo desde una sección protegida.

## Funcionalidades

- Catálogo desde Cloud Firestore.
- Detalle de producto con rutas dinámicas.
- Buscador por nombre o descripción.
- Paginación.
- Carrito global con Context API.
- Stock disponible ajustado según el carrito.
- Registro, login y logout con Firebase Authentication.
- Ruta protegida `/gestion`.
- CRUD completo: crear, leer, editar y eliminar productos.
- Formularios con validación y manejo de errores.
- Diseño responsive.
- React Helmet para títulos dinámicos.
- React-Bootstrap, styled-components y React Icons.

## Tecnologías

- React
- Vite
- JavaScript
- React Router DOM
- Context API
- Firebase Authentication
- Cloud Firestore
- React-Bootstrap
- Bootstrap
- styled-components
- React Icons
- React Helmet

## Instalación

```bash
git clone https://github.com/slackero07/preentrega-react.git
cd preentrega-react
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz:

```env
VITE_FIREBASE_API_KEY=TU_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=TU_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=TU_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=TU_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=TU_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID=TU_APP_ID
```

No subir `.env` a GitHub.

## Ejecución

```bash
npm run dev
```

Abrir la URL indicada por Vite, normalmente `http://localhost:5173`.

## Rutas

- `/` Inicio
- `/productos` Catálogo
- `/producto/:id` Detalle
- `/carrito` Carrito
- `/registro` Registro
- `/login` Login
- `/gestion` Gestión protegida

## Firebase

### Authentication
- Registro con correo y contraseña.
- Inicio y cierre de sesión.
- Persistencia del usuario autenticado.

### Firestore
La colección `productos` guarda campos como:

- `id`
- `nombre`
- `precio`
- `stock`
- `imagen`
- `descripcion`

La lectura del catálogo es pública y las operaciones de escritura quedan reservadas a usuarios autenticados.

## CRUD

Desde `/gestion` un usuario autenticado puede:

- agregar productos;
- editar productos;
- eliminar productos;
- ver los cambios reflejados en el catálogo.

## Carrito

El carrito usa Context API y permite agregar productos, mostrar cantidades, subtotales, eliminar productos, vaciar el carrito y calcular el stock disponible.

El stock real de Firestore no se descuenta por agregar productos al carrito.

## Diseño

La aplicación es responsive y utiliza React-Bootstrap, styled-components y React Icons.

## SEO

React Helmet modifica dinámicamente el título de la pestaña según la página.

## Despliegue

La aplicación puede desplegarse en Vercel. En producción se deben cargar las mismas variables de entorno configuradas localmente.

## Repositorio

https://github.com/slackero07/preentrega-react

## Aplicación publicada

https://preentrega-react-wheat.vercel.app/

## Estado del proyecto

Funcionalidades verificadas:

- Firebase y Firestore.
- Authentication.
- Registro, login y logout.
- Rutas protegidas.
- CRUD completo.
- Buscador.
- Paginación.
- Carrito.
- Stock disponible.
- Diseño responsive.
- React Helmet.

## Autor

Proyecto desarrollado como entrega final del curso React JS.
