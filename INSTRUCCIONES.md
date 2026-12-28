# AMA Real Estate — Catálogo de rentas

Sitio estático para publicar en GitHub Pages, con datos y acceso de administración en Supabase.

## Incluye
- Catálogo responsive para celular y computadora.
- Buscador y filtros por ciudad, tipo, precio y amenidades.
- Vista de disponibles y rentadas.
- Fichas de propiedad con consulta por WhatsApp, fotos y Maps.
- Inicio de sesión y panel para agregar, editar y eliminar propiedades.
- Categoría de largo plazo o vacacional.

## Paso 1 — Crear el proyecto de Supabase
1. Crear una cuenta/proyecto en https://supabase.com/.
2. Abrir SQL Editor y ejecutar todo el contenido de `supabase.sql`.
3. En Project Settings > API, copiar Project URL y la clave pública `anon` / publishable.
4. En Authentication > Settings, desactivar los registros públicos (Allow new users to sign up).
5. En Authentication > Users, crear manualmente el usuario administrador con tu correo y una contraseña segura.

La política permite lectura pública del catálogo, pero solo usuarios autenticados pueden insertar, editar y borrar. Con los registros públicos desactivados, el público no puede crear sus propias cuentas.

## Paso 2 — Configurar el sitio
1. Hacer una copia de `config.example.js` y llamarla `config.js`.
2. Completar `SUPABASE_URL`, `SUPABASE_ANON_KEY` y `WHATSAPP`.
3. `WHATSAPP` debe tener código de país y número, sin `+`, espacios ni guiones. Para México suele comenzar por `52`.
4. No publiques nunca la contraseña del administrador ni una clave `service_role`. La clave pública anon/publishable sí está pensada para el navegador y queda protegida por RLS.

## Paso 3 — Publicar gratis en GitHub Pages
1. Crear una cuenta en https://github.com/ si todavía no tenés.
2. Crear un repositorio público llamado `catalogo-ama`.
3. Subir `index.html`, `styles.css`, `app.js`, `config.js` y `supabase.sql` (el SQL también conviene conservarlo en el repositorio).
4. En GitHub, abrir Settings > Pages.
5. En Build and deployment, elegir Deploy from a branch; Branch `main`, folder `/ (root)`; guardar.
6. GitHub te dará una dirección como `https://TU-USUARIO.github.io/catalogo-ama/`.

GitHub Pages publica el contenido del repositorio. Si el repositorio es público, `config.js` también será visible: esto es normal para la clave pública anon, pero nunca pongas secretos allí. Revisá las políticas RLS antes de publicar.

## Paso 4 — Cargar propiedades
1. Abrir la URL pública del catálogo.
2. Pulsar Admin e iniciar sesión con el usuario creado en Supabase.
3. Pulsar Agregar propiedad y completar los campos.
4. Para la foto de portada, usar una URL directa y pública de imagen. Los enlaces compartidos de Drive pueden no funcionar como imagen directa; el catálogo intenta convertir enlaces estándar de `drive.google.com/file/d/...`.
5. Para álbumes completos, pegar el enlace de la carpeta de Drive; el botón Fotos abre esa carpeta.

## Personalización pendiente antes de publicar
- WhatsApp configurado: +52 984 543 8962.
- Cobertura inicial configurada: solo Tulum.
- Instagram configurado: @amarealestate25. Agregar logo oficial y fotos propias.
- Probar el acceso administrador y la edición desde un segundo dispositivo.

## Nota
Este paquete es una primera versión funcional, no está conectado todavía a tu proyecto Supabase ni publicado. El login y la gestión no funcionarán hasta completar los pasos 1 y 2.


## Si todavía no tenés GitHub
1. Entrá a https://github.com/ y elegí Sign up.
2. Registrate con tu correo y confirmá el correo electrónico.
3. Una vez dentro, pulsá el botón + (arriba a la derecha) y elegí New repository.
4. Nombre: `catalogo-ama`. Seleccioná Public y pulsá Create repository.
5. En la página del repositorio, elegí Add file > Upload files.
6. Descomprimí el ZIP en tu computadora y arrastrá los archivos de la carpeta `AMA_Real_Estate_Catalogo` al área de carga. Asegurate de incluir `config.js`.
7. Pulsá Commit changes.
8. Abrí Settings > Pages, seleccioná Deploy from a branch, elegí `main` y `/(root)`, y guardá.
9. Esperá unos minutos: GitHub mostrará la URL pública del catálogo.

No es necesario compartir conmigo tu contraseña de GitHub, Supabase ni la del administrador.
