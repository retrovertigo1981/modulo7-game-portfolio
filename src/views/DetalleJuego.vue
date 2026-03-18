<template>
	<div class="container my-5" v-if="juego">
		<h2 class="text-center mb-5 display-4">🎮 {{ juego.nombre }}</h2>

		<div class="row justify-content-center mb-5">
			<div class="col-md-4">
				<img :src="juego.imagen" class="img-fluid rounded shadow" alt="Cover" />
			</div>
			<div class="col-md-6">
				<div class="card">
					<div class="card-body">
						<h4 class="card-title mb-4">Información</h4>

						<p class="fs-5">
							<strong>Año de lanzamiento:</strong> {{ juego.year }}
						</p>

						<div class="mb-4">
							<h5 class="fw-bold">Plataformas Disponibles</h5>
							<ul class="list-group list-group-flush">
								<!-- TODO: Implementar v-for con getNombrePlataformas() -->
								<li class="list-group-item text-muted">
									Cargar plataformas...
								</li>
							</ul>
						</div>

						<div class="mb-4">
							<h5 class="fw-bold">Géneros</h5>
							<div class="d-flex gap-2 flex-wrap">
								<!-- TODO: Implementar v-for con getNombreGeneros() usando badges -->
								<span class="badge bg-secondary">Género 1</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<div class="text-center">
			<button @click="volver" class="btn btn-dark btn-lg">
				← Volver a la Biblioteca
			</button>
		</div>
	</div>

	<div v-else class="text-center my-5">
		<div class="spinner-border text-primary" role="status">
			<span class="visually-hidden">Cargando...</span>
		</div>
		<p class="mt-3 text-muted">Cargando detalles...</p>
	</div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getJuegos } from '@/services/juegoService';
import { getPlataformas } from '@/services/plataformaService';
import { getGeneros } from '@/services/generoService';

const route = useRoute();
const router = useRouter();

const juego = ref(null);
const plataformas = ref([]);
const generos = ref([]);

const volver = () => {
	router.back();
};

// TODO: Implementar loadData
const loadData = async () => {
	console.log('TODO: Cargar juego por ID:', route.params.id);
	// PISTA:
	// 1. Cargar todos los juegos (o buscar por ID si tu servicio lo permite)
	// 2. Buscar el que coincida con route.params.id
	// 3. Cargar plataformas y generos para poder resolver nombres
	// juego.value = ...
};

onMounted(loadData);

// TODO: Implementar función para obtener nombres de plataformas
// PISTA: Similar a getNombreActores en DetallePelicula.vue
const getNombrePlataformas = () => {
	if (!juego.value?.plataformas) return [];
	// Filtrar plataformas.value donde el ID esté en juego.value.plataformas
	return [];
};

// TODO: Implementar función para obtener nombres de géneros
const getNombreGeneros = () => {
	if (!juego.value?.generos) return [];
	// Similar a arriba
	return [];
};
</script>

<style scoped></style>
