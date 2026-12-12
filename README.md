# Alrededor de los EE. UU. - Proyecto final (full stack)

## Descripción

Aplicación web 'Alrededor de los EE. UU.' completa: un front-end en React y una
API propia en Node.js con base de datos MongoDB. Los usuarios se registran,
inician sesión y gestionan su perfil y sus tarjetas de lugares.

## Funcionalidad

- Registro e inicio de sesión (con correo y contraseña)
- Rutas protegidas: solo los usuarios autorizados ven el perfil y las tarjetas
- Editar el nombre, la descripción y el avatar del perfil
- Agregar tarjetas, dar y quitar 'me gusta', y eliminar tus propias tarjetas
  (no se pueden borrar las de otras personas)
- Validación de formularios en el front-end y de solicitudes en el servidor
- Registro de solicitudes y errores en archivos de log (request.log y error.log)

## Tecnologías y técnicas

Front-end (carpeta frontend/):

- React 19, Vite y React Router v5
- Context API, hooks y un hook propio para validar formularios
- Token JWT guardado en localStorage

Back-end (carpeta backend/):

- Node.js, Express y MongoDB con Mongoose
- Contraseñas con hash (bcryptjs) y autorización con JWT (jsonwebtoken)
- Validación de solicitudes con celebrate (Joi) y validator
- Manejo centralizado de errores, con los códigos 400, 401, 403, 404, 409 y 500
- Registros en formato JSON con winston y express-winston
- CORS, variables de entorno con dotenv
- ESLint (guía Airbnb)

Despliegue: servidor en la nube con nginx, PM2 para reiniciar la API si se
cae, y certificados HTTPS.

## URL de la aplicación

- Sitio: https://miaround.mooo.com
- API: https://api-miaround.mooo.com

## Cómo ejecutarlo en tu computadora

Back-end (necesita MongoDB corriendo en localhost:27017):

- cd backend
- npm install
- npm run dev: inicia la API en localhost:3000
- npm run lint: revisa el código

Front-end:

- cd frontend
- npm install
- npm run dev: inicia el sitio en localhost:5173
