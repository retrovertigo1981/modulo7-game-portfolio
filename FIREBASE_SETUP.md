
# 🔥 Guía de Configuración de Firebase

Esta guía te ayudará a conectar tu aplicación con Firebase paso a paso.

## Paso 1: Crear Proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Haz clic en **"Crear un proyecto"** (o "Add project")
3. Ingresa un nombre para tu proyecto (ej: `game-portfolio-bootcamp`)
4. Desactiva Google Analytics (o actívala si prefieres, no es necesaria para este proyecto)
5. Haz clic en **"Crear proyecto"**
6. Espera a que se cree y haz clic en **"Continuar"**

## Paso 2: Registrar la Aplicación Web

1. En la página principal del proyecto, haz clic en el icono **"</>"** (Web)
2. Asigna un nombre a la app (ej: `game-portfolio-web`)
3. **NO** selecciones "Also set up Firebase Hosting" (no lo necesitamos ahora)
4. Haz clic en **"Registrar app"**

## Paso 3: Obtener Credenciales

Aparecerá un código similar a este:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
};
```

## Paso 4: Configurar Variables de Entorno

1. En la raíz de tu proyecto, crea un archivo llamado **`.env`** (copia de `.env.example`)
2. Pega los valores correspondientes:

```env
VITE_FIREBASE_API_KEY=TU_API_KEY_AQUI
VITE_FIREBASE_AUTH_DOMAIN=TU_AUTH_DOMAIN_AQUI
VITE_FIREBASE_PROJECT_ID=TU_PROJECT_ID_AQUI
VITE_FIREBASE_STORAGE_BUCKET=TU_STORAGE_BUCKET_AQUI
VITE_FIREBASE_MESSAGING_SENDER_ID=TU_SENDER_ID_AQUI
VITE_FIREBASE_APP_ID=TU_APP_ID_AQUI
```

**⚠️ IMPORTANTE**: 
- El archivo `.env` nunca se sube a GitHub (está incluido en `.gitignore`)
- Cada alumno debe crear su propio proyecto Firebase o usar el mismo proyecto compartido con sus propias credenciales

## Paso 5: Habilitar Authentication (Autenticación)

1. En el menú lateral izquierdo, ve a **"Build"** > **"Authentication"**
2. Haz clic en **"Comenzar"** (Get started)
3. Selecciona **"Correo electrónico/Contraseña"** (Email/Password)
4. Activa la primera opción: **"Correo electrónico/Contraseña"**
5. Guarda los cambios

## Paso 6: Crear Base de Datos Firestore

1. Ve a **"Build"** > **"Firestore Database"**
2. Haz clic en **"Crear base de datos"**
3. Selecciona **"Iniciar en modo de prueba"** (Start in test mode)
   - Esto permite lectura/escritura libre por 30 días (suficiente para el bootcamp)
4. Selecciona la ubicación más cercana a tu región (ej: `us-central` o `southamerica-east1`)
5. Haz clic en **"Habilitar"**

## Paso 7: Crear Colecciones Iniciales

Debes crear manualmente las colecciones donde se guardarán los datos:

### Colección: `plataformas`
1. Ve a Firestore Database > Datos
2. Haz clic en **"Iniciar colección"**
3. ID de colección: `plataformas`
4. Crea un documento con ID automático con este campo:
   - Campo: `nombre` (string) → Valor: `PC`
5. Agrega algunos más desde la aplicación después o añade manualmente:
   - PlayStation 5
   - Xbox Series X
   - Nintendo Switch
   - Mobile

### Colección: `generos`
1. Crea otra colección llamada `generos`
2. Agrega documentos con campo `nombre`:
   - Acción
   - RPG
   - Aventura
   - Estrategia
   - Deportes

### Colección: `games`
1. Crea la colección `games` (vacía por ahora, se llenará desde la app)

### Colección: `users` (se crea automáticamente)
Esta colección se creará automáticamente cuando los usuarios se registren, pero puedes verificar su estructura:
- Documento ID: UID del usuario (generado por Firebase Auth)
- Campos: `nombre` (string), `rol` (string: "user" o "admin")

## Paso 8: Verificar la Conexión

1. Ejecuta la aplicación: `npm run dev`
2. Ve a `http://localhost:5173`
3. Intenta registrarte con un correo y contraseña
4. Verifica en Firebase Console > Authentication que aparezca el usuario
5. Verifica en Firestore Database que se haya creado el documento en la colección `users`

## 🚨 Solución de Problemas Comunes

### Error: "Firebase App already exists"
- Significa que estás inicializando Firebase dos veces. Verifica que solo importes `firebase.js` una vez.

### Error: "Permission denied" en Firestore
- La base de datos está en modo producción. Ve a Firebase Console > Firestore Database > Reglas y cambia a:

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```
*(Solo para desarrollo, nunca para producción real)*

### Error: "API key invalid"
- Verifica que copiaste correctamente todas las variables en el archivo `.env`
- Reinicia el servidor de Vite (`Ctrl+C` y `npm run dev` nuevamente) después de modificar `.env`

### No se ven los datos guardados
- Verifica en Firebase Console > Firestore que las colecciones existan
- Revisa la consola del navegador (F12) por errores de JavaScript

## ✅ Checklist Final

Antes de empezar a programar, verifica:
- [ ] Archivo `.env` creado con todas las variables
- [ ] Authentication habilitado con Email/Password
- [ ] Firestore Database creada en modo prueba
- [ ] Colecciones `plataformas` y `generos` creadas con algunos datos
- [ ] Puedes registrar un usuario sin errores
- [ ] Puedes iniciar sesión y el nombre aparece en el Navbar

¡Listo! Ahora puedes empezar a desarrollar las funcionalidades del módulo 7.
