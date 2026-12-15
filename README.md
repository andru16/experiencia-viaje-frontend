# Experiencia Viaje

Aplicación web para planificar un viaje en tres pasos: eliges país y ciudad, indicas un presupuesto en pesos colombianos y ves un resumen con el clima del destino y ese presupuesto convertido a la moneda local. Cada consulta queda en un historial de las cinco búsquedas más recientes.

La demo pública no necesita el backend PHP. Si no hay una URL de API configurada, el navegador responde con datos de ejemplo. El mismo código llama al backend Laravel cuando la variable `API_URL` está definida.

**Demo:** [https://andru16.github.io/experiencia-viaje-frontend/](https://andru16.github.io/experiencia-viaje-frontend/)

**Backend:** [andru16/experiencia-viaje-backend](https://github.com/andru16/experiencia-viaje-backend)

## Capturas

| Destino | Presupuesto |
| --- | --- |
| ![Selección de país y ciudad](docs/capturas/escritorio-destino.png) | ![Presupuesto en pesos colombianos](docs/capturas/escritorio-presupuesto.png) |

| Resumen | Historial |
| --- | --- |
| ![Resumen con clima y moneda local](docs/capturas/escritorio-resumen.png) | ![Historial de búsquedas](docs/capturas/escritorio-historial.png) |

| Móvil: destino | Móvil: resumen |
| --- | --- |
| ![Destino en el móvil](docs/capturas/movil-destino.png) | ![Resumen en el móvil](docs/capturas/movil-resumen.png) |

## Características

- Selección de país y ciudad, con la ciudad deshabilitada hasta elegir un país.
- Presupuesto con separador de miles y decimales (formato colombiano).
- Resumen con el clima de la ciudad y la conversión desde COP a la moneda del país.
- Historial de las últimas cinco búsquedas.
- Modo demostración en el cliente cuando `API_URL` está vacía.
- Integración con el API Laravel cuando `API_URL` apunta al backend.

Los países y ciudades de la demo son los mismos que siembra el backend: Inglaterra, Japón, India y Dinamarca, con diez ciudades cada uno.

## Stack

- Angular 18 y TypeScript
- RxJS y el cliente HTTP de Angular
- Axios para países, ciudades e historial, igual que la integración original
- ng-select y AutoNumeric
- Backend aparte en Laravel 10 (PHP 8.1) y MySQL

El clima en el modo real lo pide el navegador a OpenWeatherMap. Las tasas de cambio y el nombre de la moneda los pide el backend a ExchangeRate-API y Open Exchange Rates.

## Arquitectura

```mermaid
flowchart TD
  UI[Angular]
  UI -->|API_URL vacía| Demo[Datos de ejemplo en el navegador]
  UI -->|API_URL definida| API[API Laravel /api]
  UI -->|API_URL definida| Clima[OpenWeatherMap]
  API --> DB[(MySQL: países, ciudades, historial)]
  API --> FX[Tasa de cambio e información de moneda]
```

El frontend conserva el contrato del API:

| Método | Ruta | Uso |
| --- | --- | --- |
| GET | `/api/paises/obtener` | Lista de países (`id`, `nombre`) |
| GET | `/api/ciudades/obtener/{idPais}` | Ciudades de un país |
| GET | `/api/tasa-de-cambio/{base}` | Tasas con base COP |
| GET | `/api/informacion-moneda/{code}` | Nombre de la moneda |
| POST | `/api/historial-busqueda/registrar-busqueda` | Guarda `id_pais`, `id_ciudad` y `presupuesto` |
| GET | `/api/historial-busqueda/listar-historial` | Últimas cinco búsquedas |

La correspondencia país-moneda vive en el frontend: Inglaterra GBP, Japón JPY, India INR y Dinamarca DKK.

En la demo, países, ciudades, clima, tasas e historial salen de `src/app/Services/Api/demo-data.ts` y `DemoBackendService`. El historial nuevo se guarda en `sessionStorage` y se queda en las cinco entradas más recientes, como el backend. Con `API_URL` definida, esos servicios no intervienen y las peticiones van al Laravel.

## Cómo ejecutarlo

Requiere Node.js 20 o superior.

```bash
npm ci
npm start
```

Sin `API_URL`, abre [http://localhost:4200/](http://localhost:4200/) en modo demostración.

Para usar el backend local:

```bash
API_URL=http://127.0.0.1:8000 npm start
```

También puedes copiar `.env.example` a `.env` y definir ahí `API_URL`. La variable de entorno tiene prioridad sobre el archivo. El backend debe permitir el origen del frontend; su CORS de desarrollo ya acepta cualquier origen.

### Backend

En el repositorio [experiencia-viaje-backend](https://github.com/andru16/experiencia-viaje-backend):

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

Hace falta MySQL con la base indicada en `.env` (`DB_DATABASE`, por defecto `laravel`). `migrate --seed` crea los cuatro países y sus ciudades.

### Build de producción

```bash
npm run build
npm run preview
```

El build de producción usa la base `/experiencia-viaje-frontend/`, copia `index.html` a `404.html` para que GitHub Pages sirva las rutas de la SPA, y la vista previa queda en [http://127.0.0.1:4173/experiencia-viaje-frontend/](http://127.0.0.1:4173/experiencia-viaje-frontend/).

## Despliegue en GitHub Pages

El workflow `.github/workflows/pages.yml` construye el proyecto y lo publica con `actions/upload-pages-artifact` y `actions/deploy-pages` en cada push a `main`.

En el repositorio, **Settings → Pages → Build and deployment → Source** tiene que ser **GitHub Actions**. Si existe la variable de repositorio `API_URL`, el build de Pages llama al backend; si no existe, la demo publicada usa los datos de ejemplo.

## Rutas

- `/paises-ciudades/inicio`
- `/paises-ciudades/presupuesto`
- `/paises-ciudades/resumen-viaje`
- `/paises-ciudades/historial-busquedas`

En GitHub Pages esas rutas cuelgan de `/experiencia-viaje-frontend/`.
