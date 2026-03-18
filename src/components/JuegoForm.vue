<template>
	<form @submit.prevent="submitForm" class="mb-5 card p-4 shadow-sm bg-light">
		<h5 class="mb-3">{{ isEditing ? 'Editar' : 'Nuevo' }} Juego</h5>

		<div class="mb-3">
			<label class="form-label">Nombre del Juego</label>
			<!-- TODO: Agregar v-model="nombre" -->
			<input
				type="text"
				class="form-control"
				placeholder="Ej: The Witcher 3"
				required
			/>
		</div>

		<div class="mb-3">
			<label class="form-label">Año de Lanzamiento</label>
			<!-- TODO: Agregar v-model.number="year" -->
			<input type="number" class="form-control" placeholder="2024" required />
		</div>

		<div class="mb-3">
			<label class="form-label">URL de la Imagen (Poster)</label>
			<!-- TODO: Agregar v-model="imagen" -->
			<input
				type="text"
				class="form-control"
				placeholder="https://..."
				required
			/>
		</div>

		<div class="mb-3">
			<label class="form-label">Plataformas (Selección múltiple)</label>
			<!-- TODO: Agregar v-model="plataformasSeleccionadas" -->
			<select class="form-select" multiple size="4" required>
				<option disabled>Selecciona una o más...</option>
				<!-- TODO: Usar v-for para recorrer prop 'plataformas' -->
				<option value="id1">Ejemplo Plataforma 1</option>
				<option value="id2">Ejemplo Plataforma 2</option>
			</select>
			<small class="text-muted"
				>Mantén presionado Ctrl (o Cmd) para seleccionar varias</small
			>
		</div>

		<div class="mb-3">
			<label class="form-label">Géneros (Selección múltiple)</label>
			<!-- TODO: Agregar v-model="generosSeleccionados" -->
			<select class="form-select" multiple size="4" required>
				<option disabled>Selecciona uno o más...</option>
				<!-- TODO: Usar v-for para recorrer prop 'generos' -->
				<option value="id1">Ejemplo Género 1</option>
				<option value="id2">Ejemplo Género 2</option>
			</select>
		</div>

		<div class="d-flex gap-2">
			<button class="btn btn-primary" type="submit">Guardar</button>
			<button
				v-if="isEditing"
				class="btn btn-secondary"
				type="button"
				@click="cancelar"
			>
				Cancelar
			</button>
		</div>
	</form>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
	juego: Object,
	plataformas: Array,
	generos: Array,
});

const emit = defineEmits(['guardar']);

// TODO: Crear refs reactivas para cada campo del formulario
// PISTA: nombre, imagen, year, plataformasSeleccionadas (array), generosSeleccionados (array)
const nombre = ref('');
const isEditing = ref(false);

// TODO: Implementar watch para detectar cambios en props.juego
// Cuando se recibe un juego (modo edición), deben llenarse los campos
// Cuando es null (nuevo), deben limpiarse
watch(
	() => props.juego,
	(newJuego) => {
		console.log('TODO: Implementar watch. Nuevo juego:', newJuego);
		if (newJuego) {
			// Modo edición: copiar valores a los refs
			isEditing.value = true;
		} else {
			// Modo creación: limpiar
			isEditing.value = false;
		}
	},
);

const resetForm = () => {
	console.log('TODO: Limpiar todos los campos');
	isEditing.value = false;
};

const cancelar = () => {
	resetForm();
	emit('guardar', null);
};

const submitForm = () => {
	console.log('TODO: Preparar objeto y emitir');
	// PISTA: Crear un objeto con nombre, imagen, year, plataformas, generos
	// emit('guardar', objeto)
	resetForm();
};
</script>

<style scoped></style>
