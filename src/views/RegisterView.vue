<template>
	<div class="row justify-content-center mt-5">
		<div class="col-md-4">
			<h2 class="mb-4 text-center">Crear Cuenta</h2>

			<form @submit.prevent="registrar">
				<div class="mb-3">
					<label class="form-label">Nombre</label>
					<input
						type="text"
						class="form-control"
						v-model="nombre"
						required
						placeholder="Tu nombre"
					/>
				</div>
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
						placeholder="Mínimo 6 caracteres"
					/>
				</div>
				<button class="btn btn-success w-100 mb-3">Registrarse</button>

				<div class="text-center">
					<small class="text-muted">
						¿Ya tienes cuenta?
						<router-link to="/login">Inicia sesión aquí</router-link>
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
import { register, getUserRol } from '@/services/authService';

const store = useStore();
const router = useRouter();

const nombre = ref('');
const email = ref('');
const password = ref('');

const registrar = async () => {
	try {
		const user = await register(email.value, password.value, nombre.value);

		store.commit('setUser', user);

		const rol = await getUserRol(user.uid);
		store.commit('setRol', rol);

		router.push('/juegos');
	} catch (error) {
		alert('Error al registrar: ' + error.message);
	}
};
</script>

<style scoped></style>
