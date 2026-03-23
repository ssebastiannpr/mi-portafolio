# 🚀 Portafolio Personal - Full Stack Developer

Portafolio moderno, elegante y minimalista con Next.js 14 (App Router) y Tailwind CSS.

## 📁 Estructura del Proyecto

```
portafolio/
├── src/
│   └── app/
│       ├── components/          # Componentes reutilizables
│       │   ├── Navigation.tsx    # Barra de navegación
│       │   ├── Hero.tsx          # Sección principal (Hero)
│       │   ├── About.tsx         # Sección "Sobre mí"
│       │   ├── Skills.tsx        # Sección de habilidades
│       │   ├── Projects.tsx      # Sección de proyectos
│       │   ├── Contact.tsx       # Sección de contacto
│       │   └── Footer.tsx        # Pie de página
│       ├── globals.css           # Estilos globales y Tailwind
│       ├── layout.tsx            # Layout raíz con metadatos
│       └── page.tsx              # Página principal
├── public/                       # Assets estáticos
├── tailwind.config.ts            # Configuración de Tailwind
├── postcss.config.js             # Configuración de PostCSS
├── next.config.js                # Configuración de Next.js
└── package.json                  # Dependencias

```

## 🛠 Configuración Inicial

### 1. Asegúrate de tener las dependencias instaladas:

```bash
npm install
# o
yarn install
```

### 2. Instala Tailwind CSS (si no está configurado):

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Actualiza `tailwind.config.ts`:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#0f0f0f',
        'darker': '#000000',
      },
    },
  },
  plugins: [],
}
export default config
```

### 4. Asegúrate de que `postcss.config.js` esté configurado:

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

## 🎨 Características

### Diseño
- **Dark Mode**: Paleta de colores oscura (negro, gris, blanco)
- **Responsive**: Mobile-first design completamente responsive
- **Minimalista**: Espacios amplios (whitespace) para elegancia
- **Moderno**: Tipografía limpia y profesional

### Secciones
1. **Navigation**: Navegación fija con logo y menú responsive
2. **Hero**: Presentación principal con CTA buttons
3. **About**: Descripción profesional con experiencia clave
4. **Skills**: Habilidades organizadas por categorías (Frontend, Backend, Databases, Tools)
5. **Projects**: Proyectos destacados con descripción y tecnologías
6. **Contact**: Múltiples vías de contacto (email, WhatsApp, LinkedIn, GitHub)
7. **Footer**: Información de copyright

### Animaciones
- Fade-in en scroll
- Hover effects suaves
- Transiciones de color y escala
- Animaciones de entrada staggered

## 🚀 Ejecutar el Proyecto

```bash
npm run dev
# o
yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📝 Personalización

### Cambiar Nombre y Datos
1. **Hero.tsx**: Actualiza nombre, título y descripción
2. **About.tsx**: Modifica descripción profesional y experiencia
3. **Projects.tsx**: Agrega tus proyectos reales
4. **Contact.tsx**: Actualiza emails, teléfono, enlaces de redes sociales
5. **Navigation.tsx**: Personaliza el logo/nombre en la barra

### Colores
Los colores se pueden ajustar en:
- `globals.css`: Variables CSS personalizadas
- `tailwind.config.ts`: Temas de colores

### Tipografía
Usamos la fuente `Inter` de Google Fonts. Para cambiarla:
1. Edita `layout.tsx`
2. Importa la fuente deseada desde `next/font/google`

## 📦 Dependencias Principales

```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "next": "^14.x"
  },
  "devDependencies": {
    "tailwindcss": "^3.x",
    "postcss": "^8.x",
    "autoprefixer": "^10.x",
    "typescript": "^5.x"
  }
}
```

## 🎯 Extras Opcionales

### Agregar Framer Motion (animaciones avanzadas):

```bash
npm install framer-motion
```

Luego importa en tus componentes:
```typescript
import { motion } from 'framer-motion';
```

### Agregar sistema de contacto:
Integra con servicios como:
- **EmailJS**: Para enviar emails directamente
- **Formspree**: Para formularios sin backend
- **Supabase**: Para guardar mensajes en base de datos

## 🔧 Troubleshooting

### Tailwind CSS no se aplica
- Verifica que `globals.css` esté importado en `layout.tsx`
- Comprueba que la ruta en `tailwind.config.ts` sea correcta
- Reinicia el servidor de desarrollo

### Componentes no se cargan
- Verifica que todos los componentes tengan `'use client'` (si usan hooks)
- Comprueba los imports en `page.tsx`

## 📄 Licencia

Este es un proyecto personal de demostración.

---

**Construido con ♥ por Sebastian Developer**
