<template>
	<div class="card shadow-sm h-100">
		<!-- TODO: :src debe ser dinámico (props.juego.imagen) -->
		<img
			src="https://via.placeholder.com/300x400?text=Game+Cover"
			class="card-img-top"
			alt="Game Cover"
			style="height: 300px; object-fit: cover"
		/>

		<div class="card-body">
			<h5 class="card-title">
				<!-- TODO: Mostrar props.juego.nombre -->
				Nombre del Juego
			</h5>
			<p class="text-muted">
				<!-- TODO: Mostrar props.juego.year -->
				Año: 2024
			</p>
			<p class="small text-muted">
				<span class="me-3">
					🎮 Plataformas:
					<!-- TODO: Mostrar cantidad real: props.juego.plataformas?.length || 0 -->
					0
				</span>
				<span>
					🎯 Géneros:
					<!-- TODO: Mostrar cantidad real: props.juego.generos?.length || 0 -->
					0
				</span>
			</p>
		</div>

		<div class="card-footer text-center">
			<!-- TODO: :to debe usar props.juego.id -->
			<router-link to="/juegos/123" class="btn btn-info btn-sm me-2"
				>Ver Detalles</router-link
			>

			<!-- Botones solo para admin -->
			<template v-if="isAdmin">
				<!-- TODO: @click="emit('edit', props.juego)" -->
				<button class="btn btn-primary btn-sm me-2">Editar</button>
				<!-- TODO: @click="emit('delete', props.juego.id)" -->
				<button class="btn btn-danger btn-sm">Eliminar</button>
			</template>
		</div>
	</div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const isAdmin = computed(() => store.state.rol === 'admin');

// TODO: Definir props: juego (tipo Object, required)
const props = defineProps({
	// juego: Object
});

// TODO: Definir emits: 'edit', 'delete'
const emit = defineEmits([]);
</script>

<style scoped></style>
