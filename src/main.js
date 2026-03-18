import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { VueFire, VueFireFirestoreOptionsAPI } from 'vuefire'
import { firebaseApp } from './firebase/firebase'
import store from './store'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase/firebase'
import { getUserProfile } from './services/authService'

// Bootstrap CSS y JS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

// CSS propio (opcional, para estilos globales adicionales)
// import './assets/css/main.css'

const app = createApp(App)

app.use(router)
app.use(store)

// Configuración de VueFire para integración con Firebase
app.use(VueFire, {
    firebaseApp,
    modules: [
        VueFireFirestoreOptionsAPI()
    ]
})

// Listener de estado de autenticación
// Mantiene la sesión activa al recargar la página
onAuthStateChanged(auth, async (user) => {
    if (user) {
        // Usuario logueado: guardar en store y cargar perfil
        store.commit('setUser', user)
        const profile = await getUserProfile(user.uid)
        if (profile) {
            store.commit('setUserProfile', profile)
            store.commit('setRol', profile.rol)
        }
    } else {
        // Usuario no logueado: limpiar store
        store.commit('logout')
    }
})

app.mount('#app')