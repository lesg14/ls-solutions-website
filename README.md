# LS Solutions Website

Sitio corporativo responsive para presentar los servicios técnicos, proyectos, contacto y futuras ofertas de productos de LS Solutions.

## Funciones actuales

- Página principal con servicios, portafolio, información corporativa, preguntas frecuentes y contacto por WhatsApp.
- Reseñas de clientes con calificación de 1 a 5, publicadas automáticamente mediante Supabase.
- Cobertura y horario de atención, editables en `lib/business.ts`.
- Tema claro/oscuro e idioma español, inglés y francés.
- Analítica de Vercel y eventos de intención de contacto por WhatsApp.
- Monitorización de errores del catálogo de Supabase cuando se habilite.
- Política de privacidad en `/privacidad`.
- Páginas personalizadas para errores inesperados y rutas 404.
- Pruebas unitarias/componentes con Vitest y pruebas E2E con Playwright.

## Requisitos

- Node.js 22
- pnpm 11.5.0

## Desarrollo local

```powershell
pnpm install
Copy-Item .env.example .env.local
pnpm dev
```

Abre `http://localhost:3000`.

`NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` son necesarios para las reseñas y, cuando se monte, para el catálogo. Sin ellos, la sección de testimonios permanece oculta. Las operaciones públicas de productos usan Row Level Security y únicamente admiten lectura anónima.

## Calidad y validación

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

### Pruebas E2E

Instala el navegador una vez y ejecuta las pruebas:

```powershell
pnpm exec playwright install chromium
pnpm test:e2e
```

Para abrir el navegador durante la ejecución:

```powershell
pnpm test:e2e:headed
```

Las pruebas usan un servidor Next.js en `http://127.0.0.1:3100`, validan navegación de escritorio y móvil, y cubren la página 404. También actualizan las capturas de referencia guardadas en `docs/screenshots`.

## Operación y despliegue

1. Configura `NEXT_PUBLIC_SITE_URL` con el dominio canónico de producción.
2. Activa Vercel Web Analytics para el proyecto.
3. Configura las variables públicas de Supabase y ejecuta `supabase/reviews.sql` en su editor SQL para activar las reseñas.
4. Para crear la tabla y políticas del catálogo, ejecuta `supabase/schema.sql` en el editor SQL de Supabase.
5. Verifica que CI esté en verde antes de desplegar.

Los datos de productos son públicos; nunca debes colocar claves `service_role`, contraseñas o secretos del servidor en variables `NEXT_PUBLIC_*`.

### Reseñas de clientes

- Al terminar un servicio, envía al cliente el enlace `https://<dominio>/calificar`. La página no aparece en el menú ni en buscadores.
- Las reseñas se publican sin revisión previa; la página principal muestra las 9 más recientes y oculta la sección si no hay ninguna.
- Para ocultar una, cambia `is_visible` a `false` en la tabla `reviews` desde el panel de Supabase.
- La base de datos acepta un máximo de 10 reseñas por hora para limitar el spam.

### Eventos analíticos

- `WhatsApp conversion`: intención de abrir WhatsApp. La propiedad `source` identifica el origen (`hero`, `header`, `services`, `portfolio`, `contact-form`, `contact-direct`, `footer`, `floating` o `product`).
- `Catalog load failed`: fallo al consultar el catálogo de productos.

Estos eventos confirman microconversiones e incidencias técnicas. Una venta o solicitud confirmada en WhatsApp se completa fuera del sitio y debe verificarse con el proceso comercial.

Los eventos personalizados de Vercel requieren un plan Pro o Enterprise. En producción, confirma su recepción desde el panel de Web Analytics después de generar un clic de prueba y un fallo controlado del catálogo.

## Capturas

![Página principal en escritorio](docs/screenshots/desktop-home.png)

![Navegación móvil](docs/screenshots/mobile-contact.png)

## Estructura principal

- `app/`: rutas, metadatos, sitemap, privacidad y páginas de error.
- `components/`: secciones y controles reutilizables del sitio.
- `lib/`: configuración, traducciones, integración de analítica y clientes externos.
- `e2e/`: pruebas de navegación con Playwright.
- `supabase/`: esquema y actualización de imágenes del catálogo.

## CI

GitHub Actions ejecuta typecheck, lint, pruebas unitarias/componentes, el build de producción y las pruebas E2E en cada pull request y push a `master`. La versión de pnpm se obtiene del campo `packageManager` de `package.json`.
