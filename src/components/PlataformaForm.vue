<template>
	<form @submit.prevent="submitForm" class="mb-5 card p-4 shadow-sm">
		<h5 class="mb-3">{{ isEditing ? 'Editar' : 'Nueva' }} Plataforma</h5>
		<div class="mb-3">
			<label class="form-label">Nombre de la Plataforma</label>
			<input
				type="text"
				class="form-control"
				v-model="nombre"
				placeholder="Ej: PlayStation 5"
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
	plataforma: Object,
});

const emit = defineEmits(['guardar']);

const nombre = ref('');
const isEditing = ref(false);

watch(
	() => props.plataforma,
	(newPlataforma) => {
		if (newPlataforma) {
			nombre.value = newPlataforma.nombre;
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
	emit('guardar', null); // Emitir null para cancelar edición
};

const submitForm = () => {
	emit('guardar', {
		nombre: nombre.value,
	});
	resetForm();
};
</script>

<style scoped></style>
