# AXEL.DEV — Portfolio Profesional

Portfolio premium de Axel Hernández, desarrollador Full Stack especializado en SaaS, sistemas empresariales y automatización.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Material UI (MUI)
- Framer Motion
- Resend (formulario de contacto)

## Desarrollo local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `RESEND_API_KEY` | API key de [Resend](https://resend.com) |
| `CONTACT_TO_EMAIL` | Email destino del formulario |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (ej. `https://axel.dev`) |

## Despliegue en Vercel

1. Conecta el repositorio
2. Configura las variables de entorno
3. Despliega

## Estructura extensible

El contenido vive en `src/data/` para facilitar ediciones. Rutas futuras reservadas:

- `/blog` — artículos técnicos
- `/products` — productos digitales

## Assets

Reemplaza los placeholders en `public/images/`:

- Foto profesional → actualizar `AboutSection.tsx` para usar `next/image`
- Screenshots de proyectos → actualizar `ProjectsSection.tsx`
