<template>
	<form @submit.prevent="submitForm" class="mb-5 card p-4 shadow-sm">
		<h5 class="mb-3">{{ isEditing ? 'Editar' : 'Nuevo' }} Género</h5>
		<div class="mb-3">
			<label class="form-label">Nombre del Género</label>
			<input
				type="text"
				class="form-control"
				v-model="nombre"
				placeholder="Ej: RPG"
				required
			/>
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
	genero: Object,
});

const emit = defineEmits(['guardar']);

const nombre = ref('');
const isEditing = ref(false);

watch(
	() => props.genero,
	(newGenero) => {
		if (newGenero) {
			nombre.value = newGenero.nombre;
			isEditing.value = true;
		} else {
			nombre.value = '';
			isEditing.value = false;
		}
	},
	{ immediate: true },
);

const resetForm = () => {
	nombre.value = '';
	isEditing.value = false;
};

const cancelar = () => {
	resetForm();
	emit('guardar', null);
};

const submitForm = () => {
	emit('guardar', {
		nombre: nombre.value,
	});
	resetForm();
};
</script>

<style scoped></style>
