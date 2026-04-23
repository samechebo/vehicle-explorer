# 🚗 VEHICLE EXPLORER

Aplicación web construida con **React** + **Three.js** que consume la API pública de **NHTSA (National Highway Traffic Safety Administration)** del Departamento de Transporte de EE.UU. Permite explorar marcas, modelos y especificaciones de vehículos con una experiencia 3D interactiva.

---

## 🎯 Criterios de evaluación cubiertos

| Criterio | Estado |
|---|---|
| ✅ React (v18) | Cumplido |
| ✅ API pública real (NHTSA vPIC) | Cumplido |
| ✅ Visualización en tarjetas con paginación | Cumplido |
| ✅ Elemento 3D con Three.js + React Three Fiber | Cumplido |
| ✅ Diseño visual trabajado y responsive | +0.5 |
| ✅ 3D avanzado: animaciones, interacción, OrbitControls, Float, Sparkles | +0.5 |
| ✅ Filtros, búsqueda y paginación | +0.3 |
| ✅ Estados de carga y error | +0.3 |
| ✅ Listo para despliegue en Vercel | +0.2 |
| ✅ localStorage como caché de respuestas API | +0.2 |

**Total máximo posible: 5.0**

---

## 🌐 API utilizada

**NHTSA vPIC API** — National Highway Traffic Safety Administration  
URL base: `https://vpic.nhtsa.dot.gov/api/vehicles`

- 100% gratuita, sin API key, sin registro
- Fuente oficial del gobierno de EE.UU.
- +11,000 fabricantes registrados
- Modelos por marca, por año, decodificación de VIN

### Endpoints usados

```
GET /GetAllMakes?format=json
GET /GetModelsForMake/{make}?format=json
GET /GetModelsForMakeYear/make/{make}/modelyear/{year}?format=json
```

---

## 🧊 Elemento 3D

Auto 3D construido **100% con geometrías procedurales de Three.js** (sin modelos externos):

- Carrocería con materiales `MeshPhysicalMaterial` (metalness, clearcoat, reflectivity)
- Ruedas con rines, radios y neumáticos animados
- Vidrios con transmisión y transparencia
- Faros y luces traseras con `emissiveIntensity`
- Animación de flotación (`Float`) y partículas (`Sparkles`)
- **Interacción completa**: arrastra para girar, scroll para zoom
- Color dinámico según la marca seleccionada

Librerías 3D:
- `three` ^0.160.0
- `@react-three/fiber` ^8.15.0
- `@react-three/drei` ^9.92.0

---

## ✨ Funcionalidades

- 🔍 **Búsqueda** por nombre de marca (texto libre)
- 📅 **Filtro por año** (1990–2024)
- ⭐ **Marcas populares** con acceso rápido (20 marcas)
- 📄 **Paginación** de resultados (20 por página)
- 🖱️ **Modal de detalle** al hacer clic en una tarjeta
- 💾 **Caché en localStorage** (24h) para reducir peticiones
- ⚡ **Estados de carga, error y vacío** manejados
- 📱 **Diseño responsive** (mobile, tablet, desktop)
- 🎨 **Color dinámico** del auto 3D según la marca

---

## 🚀 Cómo ejecutarlo

### Requisitos
- Node.js 16+ 
- npm 7+

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/vehicle-explorer.git
cd vehicle-explorer

# Instalar dependencias
npm install

# Iniciar en desarrollo
npm start
```

La app abre en `http://localhost:3000`

### Build para producción

```bash
npm run build
```

---

## ☁️ Despliegue en Vercel

1. Subir el proyecto a GitHub
2. Ir a [vercel.com](https://vercel.com) → **New Project**
3. Importar el repositorio
4. Framework: **Create React App** (se detecta automáticamente)
5. Click en **Deploy**

El archivo `vercel.json` ya está configurado.

---

## 🗂️ Estructura del proyecto

```
vehicle-explorer/
├── public/
│   ├── index.html
│   └── manifest.json          # PWA manifest
├── src/
│   ├── components/
│   │   ├── Car3D.jsx           # Modelo 3D del auto (Three.js)
│   │   ├── Header.jsx          # Navegación fija con scroll effect
│   │   ├── Hero.jsx            # Sección hero con 3D y selector de color
│   │   ├── StatsBar.jsx        # Estadísticas de la API
│   │   ├── Explorer.jsx        # Sección principal: búsqueda + grid
│   │   ├── SearchBar.jsx       # Barra de búsqueda y filtros
│   │   ├── VehicleCard.jsx     # Tarjeta de cada modelo
│   │   ├── DetailPanel.jsx     # Modal de detalles con 3D
│   │   ├── States.jsx          # Loading, Error, Empty states
│   │   └── Footer.jsx
│   ├── utils/
│   │   └── api.js              # Llamadas a NHTSA + caché localStorage
│   ├── App.jsx
│   ├── index.js
│   └── index.css               # Design system con variables CSS
├── vercel.json
├── package.json
└── README.md
```

---

## 🎨 Stack tecnológico

| Tecnología | Uso |
|---|---|
| React 18 | Framework principal |
| Three.js | Motor 3D |
| @react-three/fiber | React renderer para Three.js |
| @react-three/drei | Helpers 3D (OrbitControls, Float, Sparkles) |
| NHTSA vPIC API | Datos de vehículos |
| localStorage | Caché de respuestas |
| CSS Variables | Design system |
| Google Fonts (Orbitron + Syne) | Tipografía |

---

## 👨‍💻 Autores

Proyecto desarrollado para **Parcial 2 — 2026**
