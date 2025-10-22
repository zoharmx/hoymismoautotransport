# HoyMismo AutoTransport

Sitio web profesional para HoyMismo AutoTransport - Servicio de transporte de vehículos.

## 🚀 Características

- ✅ Landing page altamente visual y optimizada para conversión
- ✅ Hero section con animaciones impactantes
- ✅ Calculadora de cotización interactiva
- ✅ Secciones de servicios, proceso, testimonios y FAQ
- ✅ Portal de cliente integrado
- ✅ Diseño responsive y móvil-first
- ✅ Animaciones fluidas con Framer Motion
- ✅ SEO optimizado
- ✅ Next.js 14 con TypeScript
- ✅ Tailwind CSS para estilos

## 📦 Instalación

```bash
npm install
```

## 🛠️ Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🏗️ Build

```bash
npm run build
npm start
```

## 🚢 Deployment

Este proyecto está optimizado para deployment en Vercel:

1. Push tu código a GitHub
2. Conecta tu repositorio en Vercel
3. Vercel detectará automáticamente Next.js y desplegará

## 📁 Estructura del Proyecto

```
hoymismo-web/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── portal/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── Services.tsx
│   │   ├── Process.tsx
│   │   ├── QuoteCalculator.tsx
│   │   ├── Testimonials.tsx
│   │   └── FAQ.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Container.tsx
│       └── Section.tsx
├── lib/
│   └── utils.ts
└── public/
    └── images/
        ├── logo.png
        └── border-crossing.png
```

## 🎨 Personalización

### Colores de Marca
Los colores están definidos en `tailwind.config.ts`:
- Primary: #FF6B35 (Naranja HoyMismo)
- Secondary: #004E89 (Azul)
- Accent: #FFD23F (Amarillo/Dorado)

### Contenido
Actualiza el contenido en cada componente según sea necesario.

## 📞 Contacto

Para soporte, contacta a: info@hoymismo.com

## 📄 Licencia

© 2024 HoyMismo AutoTransport. Todos los derechos reservados.
