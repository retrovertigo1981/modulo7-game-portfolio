

# 🎮 Game Portfolio - Módulo 7 Bootcamp Frontend

Este es un proyecto base (boilerplate) desarrollado con **Vue 3 + Firebase** para el módulo 7 del bootcamp. Representa una aplicación de gestión de videojuegos donde podrás crear tu propio portafolio digital.

## 📋 ¿Qué es esto?

Este repositorio contiene una aplicación funcional pero **incompleta intencionalmente**. Tu misión es completar las partes marcadas con `// TODO:` para construir una aplicación CRUD completa con autenticación.

### Estado actual:
- ✅ **Configuración lista**: Firebase, Router, Vuex y Bootstrap configurados.
- ✅ **Autenticación funcional**: Login/Register/Logout operativos.
- ✅ **Ejemplos completos**: CRUD de Plataformas y Géneros (para que veas cómo se hace).
- ❌ **CRUD de Juegos**: Requiere tu implementación (ver comentarios TODO).

## 🚀 Tecnologías Utilizadas

- **Vue 3** (Composition API con `<script setup>`)
- **Vue Router 4** (Navegación SPA)
- **Vuex 4** (Manejo de estado global)
- **Firebase** (Firestore Database + Authentication)
- **Bootstrap 5** (Estilos y componentes UI)
- **Vite** (Build tool y servidor de desarrollo)

## 🛠️ Instalación y Configuración

### Paso 1: Clonar e instalar dependencias
```bash
git clone [URL_DEL_REPO]
cd [NOMBRE_CARPETA]
npm install
```

### Paso 2: Configurar Firebase
> **IMPORTANTE**: Sigue la guía detallada en `./FIREBASE_SETUP.md` antes de ejecutar la aplicación.

### Paso 3: Ejecutar en desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`

## 📁 Estructura del Proyecto

```plain
src/
├── components/
│   ├── layout/           # Navbar y Footer (completos)
│   ├── game/             # Componentes de Juegos (con TODOs)
│   ├── PlataformaForm.vue
│   └── GeneroForm.vue
├── views/
│   ├── JuegosView.vue        # ⚠️ Requiere completar (TODOs)
│   ├── DetalleJuego.vue      # ⚠️ Requiere completar (TODOs)
│   ├── PlataformasView.vue   # ✅ Ejemplo completo
│   ├── GenerosView.vue       # ✅ Ejemplo completo
│   ├── LoginView.vue         # ✅ Funcional
│   └── RegisterView.vue      # ✅ Funcional
├── services/
│   ├── authService.js        # ✅ Firebase Auth
│   ├── juegoService.js       # ✅ CRUD listo para usar
│   ├── plataformaService.js  # ✅ CRUD completo
│   └── generoService.js      # ✅ CRUD completo
├── firebase/
│   └── firebase.js           # ✅ Configuración
├── router/
│   └── index.js              # ✅ Rutas protegidas
└── store/
    └── index.js              # ✅ Estado de autenticación
```

## 🎯 Tareas a Completar (Módulo 7)

Busca los comentarios `// TODO:` en estos archivos:

### 1. `src/views/JuegosView.vue`
* Implementar `loadData()` para cargar juegos desde Firestore.
* Completar `guardarJuego()` para crear/editar.
* Implementar `removeJuego()` con confirmación.
* Activar el `v-for` para mostrar la lista de juegos.

### 2. `src/components/JuegoForm.vue`
* Conectar `v-model` en todos los inputs.
* Implementar `watch` para modo edición.
* Completar `submitForm()` para emitir datos.

### 3. `src/components/JuegoCard.vue`
* Conectar `props` para recibir datos del juego.
* Implementar `emits` para editar/eliminar.
* Mostrar datos dinámicos (nombre, año, contadores).

### 4. `src/views/DetalleJuego.vue`
* Implementar carga de juego específico por ID.
* Crear métodos para resolver nombres de plataformas/géneros desde sus IDs.

## 💡 Consejos para Resolver
* **Mira los ejemplos**: Los archivos `PlataformasView.vue` y `GenerosView.vue` tienen CRUDs completos funcionando. Úsalos como referencia.
* **Consola del navegador**: Usa `console.log()` para ver qué datos estás recibiendo.
* **Firebase Console**: Verifica que los datos se estén guardando en la base de datos.
* **Vue DevTools**: Instala la extensión del navegador para ver el estado de Vuex y los componentes.

## 🔐 Roles de Usuario
* **Usuario normal**: Puede ver la lista de juegos y detalles.
* **Admin**: Acceso a gestionar Plataformas, Géneros y crear/editar/eliminar Juegos.

> **Nota**: El primer usuario registrado no es admin por defecto. Para crear un admin, modifica manualmente el campo `rol` en Firestore (colección `users`, campo `rol: 'admin'`).

## 📚 Documentación Adicional
* [Vue 3 Docs](https://vuejs.org/)
* [Vue Router](https://router.vuejs.org/)
* [Firebase Firestore](https://firebase.google.com/docs/firestore)
* [Bootstrap 5](https://getbootstrap.com/)

## ✨ Resultado Esperado
Al completar las tareas, deberías tener una aplicación donde puedas:
1. Ver una biblioteca de videojuegos con imágenes.
2. Filtrar/ver detalles de cada juego.
3. (Como admin) Agregar, editar y eliminar juegos con sus relaciones.
4. Gestionar plataformas y géneros.

¡Buena suerte con el desarrollo! 🚀


