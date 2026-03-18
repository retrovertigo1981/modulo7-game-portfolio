<template>
	<div class="row justify-content-center mt-5">
		<div class="col-md-4">
			<h2 class="mb-4 text-center">Iniciar Sesión</h2>

			<form @submit.prevent="iniciarSesion">
				<div class="mb-3">
					<label class="form-label">Email</label>
					<input
						type="email"
						class="form-control"
						v-model="email"
						required
						placeholder="tu@email.com"
					/>
				</div>
				<div class="mb-4">
					<label class="form-label">Contraseña</label>
					<input
						type="password"
						class="form-control"
						v-model="password"
						required
						placeholder="••••••••"
					/>
				</div>
				<button class="btn btn-primary w-100 mb-3">Iniciar Sesión</button>

				<div class="text-center">
					<small class="text-muted">
						¿No tienes cuenta?
						<router-link to="/register">Regístrate aquí</router-link>
					</small>
				</div>
			</form>
		</div>
	</div>
</template>

<script setup>
import { ref } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { login, getUserRol, getUserProfile } from '../services/authService';

const store = useStore();
const router = useRouter();

const email = ref('');
const password = ref('');

const iniciarSesion = async () => {
	try {
		const user = await login(email.value, password.value);

		store.commit('setUser', user);

		const rol = await getUserRol(user.uid);
		store.commit('setRol', rol);

		const profile = await getUserProfile(user.uid);
		store.commit('setUserProfile', profile);

		router.push('/juegos');
	} catch (error) {
		alert('Error al iniciar sesión: ' + error.message);
	}
};
</script>

<style scoped></style>
