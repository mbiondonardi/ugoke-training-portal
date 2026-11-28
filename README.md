# Ugoke · Portal de Capacitación para Pacientes

Portal web interactivo y accesible diseñado para capacitar a los pacientes de **Ugoke Kinesiología** en el uso autónomo y seguro de su plataforma de rehabilitación domiciliaria ([ugoke.com.ar](https://ugoke.com.ar/login)).

> **Demo en vivo:** [https://mbiondonardi.github.io/ugoke-training-portal/](https://mbiondonardi.github.io/ugoke-training-portal/)

## Qué problema resuelve

Muchos pacientes en rehabilitación —especialmente adultos mayores o personas con baja experiencia digital— abandonan sus rutinas domiciliarias por fricción al iniciar sesión, dudas sobre cómo leer series y descansos, falta de acceso sin conexión o incertidumbre sobre a quién contactar ante dolor agudo.

Este portal ofrece un recorrido guiado de ~20 minutos, al ritmo de cada persona y desde cualquier dispositivo, para desarrollar autonomía digital y seguridad clínica en casa.

## Funcionalidades principales

- **Recorrido guiado con seguimiento local (`#/inicio`):** mapa interactivo de 4 módulos con progreso persistente en `localStorage`, guía paso a paso para crear el acceso directo de Ugoke en Android, iOS y escritorio (con detección automática de plataforma y pasos tildables) y mural interactivo de Genially.
- **Módulo 1 · Acceso y Perfil (`#/acceso-y-perfil`):** explicación del ingreso con DNI y clave temporal, simulador seguro de inicio de sesión con datos ficticios (sin campos reales para proteger la privacidad), cambio de contraseña, cierre de sesión en equipos compartidos, guía interactiva y pregunta de comprobación.
- **Módulo 2 · Mis Ejercicios (`#/mis-ejercicios`):** lectura del plan activo e historial, comprensión de series, repeticiones y tiempos de descanso, descarga del plan en PDF para entrenar sin conexión, visor ampliable de capturas y pregunta de comprobación.
- **Módulo 3 · Pedir Ayuda (`#/contacto`):** diferenciación clara entre canales clínicos (WhatsApp ante dolor o molestias) y soporte técnico, acceso al Plan de Capacitación en PDF descargable, video tutorial paso a paso y pregunta de comprobación.
- **Módulo 4 · Evaluación Integradora (`#/evaluacion`):** simulador de 9 situaciones cotidianas organizadas en 3 etapas con retroalimentación inmediata, diagnóstico final con enlaces de repaso por tema, reintento ilimitado y lista de autoevaluación (*"Lo que ya sé hacer"*).
- **Tu Opinión (`#/encuesta`):** encuesta nativa de experiencia de usuario pensada para pacientes (en esta versión de demostración guarda las respuestas de forma local en el navegador).
- **Panel Analítico de Seguimiento (`#/reportes`):** vista pensada para kinesiólogos y capacitadores (oculta del menú principal para no generar presión evaluativa; accesible por `#/reportes` o con tres clics en el pie de página). Incluye:
  1. **Indicadores críticos:** tasa de aprobación integradora, cumplimiento excluyente del protocolo ante dolor agudo y adopción de soporte sin conexión.
  2. **Logro por objetivo específico (OE1, OE2, OE3)** frente a metas definidas.
  3. **Brecha de falsa autonomía:** gráfico comparativo entre lo que el paciente declara saber y lo que resuelve en el simulador.
  4. **Muestra piloto de 35 pacientes**, simulador de intentos en vivo, exportación a CSV y vista optimizada para impresión.
  - _Código de acceso demo del panel:_ `123456`

## Accesibilidad e Inclusión

El portal está diseñado bajo criterios WCAG AA priorizando a adultos mayores y personas con baja visión o dificultades lectoras:

- **Modo dislexia:** tipografía `OpenDyslexic` integrada localmente (`@fontsource/opendyslexic`, cargada bajo demanda), interlineado ampliado (`1.8`), ajuste de espaciado entre palabras, eliminación de cursivas y texto justificado, y fondo crema suave (`#FBF8F1`) en modo claro.
- **Alto contraste:** redefinición dinámica mediante variables CSS de neutros y acentos para lograr máximo contraste, bordes reforzados, enlaces subrayados y foco de `4px`.
- **Escalado de texto (`A-` / `A+`):** escala únicamente la tipografía (del 90 % al 130 %) mediante `--font-scale`, sin deformar márgenes, íconos ni contenedores; probado desde `320 px` hasta escritorio.
- **Modo claro / oscuro sin parpadeo:** las preferencias de tema, tamaño de texto, alto contraste y dislexia se aplican desde un script inline en `index.html` antes del primer pintado.
- **Audio-guías en cada pantalla:** reproducción de episodios grabados (`.m4a` / `.mp3` en `src/assets/audio/`) con respaldo automático mediante Web Speech API priorizando voces en español rioplatense (`es-AR`).
- **Navegación completa por teclado:** enlace *"Saltar al contenido principal"*, gestión de foco al cambiar de sección o situación del simulador, anillos `:focus-visible` de alto contraste y visor de imágenes operable con `Enter` y `Escape`.
- **Respeto por preferencias del sistema:** soporte para `prefers-reduced-motion` y `prefers-color-scheme`, además de hojas de estilo específicas para impresión (`@media print`).

## Stack técnico

- **Frontend:** React 18 · Vite 6 · Tailwind CSS 3
- **Iconografía y tipografía:** `lucide-react` · `@fontsource/opendyslexic` · Google Fonts (`Atkinson Hyperlegible Next` y `Besley`)
- **Ruteo y estado:** Hash routing nativo sincronizado con `window.location.hash` · persistencia en `localStorage` / `sessionStorage`
- **Servidor local y despliegue:** servidor Node.js sin dependencias externas (`server.js`) con headers de seguridad y endpoint local `/api/analytics` · configuración lista para hosting estático (`netlify.toml` y `base: './'`)

## Estructura del proyecto

```text
├── index.html                   # Documento base y carga sin parpadeo de preferencias de lectura
├── netlify.toml                 # Configuración de despliegue estático y cabeceras de seguridad
├── server.js                    # Servidor HTTP local para dist/ y persistencia opcional de analítica
├── public/
│   ├── favicon.svg
│   ├── assets/
│   │   ├── images/              # Capturas de pantalla de Ugoke y portada del plan
│   │   └── videos/              # Video tutorial guiado
│   └── docs/                    # Plan de capacitación descargable (PDF)
└── src/
    ├── App.jsx                  # Navegación por hash, gestión de foco y layout principal
    ├── index.css                # Tokens, alto contraste, modo dislexia y estilos de impresión
    ├── assets/audio/            # Audio-guías grabadas por sección (.m4a)
    ├── components/
    │   ├── common/              # Acceso directo, pregunta rápida, visor Genially y zoom de imágenes
    │   ├── encuesta/            # Pestaña de opinión del paciente
    │   ├── inicio/              # Hero con recorrido interactivo, resumen de módulos y mural
    │   ├── layout/              # Navbar con barra de accesibilidad, audio-guía y footer
    │   ├── modulo1/ … modulo4/  # Contenidos, práctica segura, simulador clínico y feedback nativo
    │   └── reportes/            # Panel analítico de seguimiento (#/reportes)
    ├── data/                    # Contenidos de módulos, casos del simulador y lista de cotejo
    ├── hooks/                   # Tema, tamaño de fuente, opciones de lectura y síntesis de voz
    ├── services/                # Progreso del paciente y motor analítico de evaluaciones
    └── theme/palette.js         # Paleta centralizada (claro, oscuro y tintes por módulo)
```

## Cómo ejecutarlo localmente

**Requisitos:** [Node.js](https://nodejs.org/) 18 o superior.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abrí `http://127.0.0.1:3000` en el navegador.

### Build de producción

```bash
npm run build    # Genera la versión optimizada en dist/
npm run preview  # Previsualiza el build con Vite
npm run serve    # Sirve dist/ con server.js (incluye endpoint local /api/analytics)
```

Al usar `base: './'`, la carpeta `dist/` puede desplegarse directamente en Netlify, Vercel, GitHub Pages o cualquier hosting estático, tanto en raíz como en subrutas.

## Créditos

Proyecto diseñado y desarrollado en conjunto por:

- Martín Biondo Nardi
- Iker Gabriel Mansilla
- Santiago Martín Bosi
- Francisco Demaría
- Agustín Gil
