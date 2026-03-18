<template>
	<h2 class="text-center my-5">Gestión de Plataformas</h2>
	<p class="text-muted text-center mb-4">
		Administra las consolas y plataformas disponibles (PC, PlayStation, Xbox,
		Switch, etc.)
	</p>

	<PlataformaForm
		:plataforma="plataformaSeleccionada"
		@guardar="guardarPlataforma"
	/>

	<table class="table table-striped table-hover mb-5">
		<thead class="table-dark">
			<tr>
				<th>Nombre</th>
				<th class="text-end">Acciones</th>
			</tr>
		</thead>
		<tbody>
			<tr v-for="plataforma in plataformas" :key="plataforma.id">
				<td>{{ plataforma.nombre }}</td>
				<td class="text-end">
					<button
						class="btn btn-primary btn-sm me-2"
						@click="editPlataforma(plataforma)"
					>
						Editar
					</button>
					<button
						class="btn btn-danger btn-sm"
						@click="removePlataforma(plataforma.id)"
					>
						Eliminar
					</button>
				</td>
			</tr>
		</tbody>
	</table>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import PlataformaForm from '@/components/PlataformaForm.vue';
import {
	getPlataformas,
	createPlataforma,
	updatePlataforma,
	deletePlataforma,
} from '../services/plataformaService';

const plataformas = ref([]);
const plataformaSeleccionada = ref(null);
const isEditing = ref(false);

const loadPlataformas = async () => {
	try {
		plataformas.value = await getPlataformas();
	} catch (error) {
		console.error('Error al cargar plataformas: ', error);
	}
};

onMounted(loadPlataformas);

const guardarPlataforma = async (plataforma) => {
	if (isEditing.value) {
		await updatePlataforma(plataformaSeleccionada.value.id, plataforma);
	} else {
		await createPlataforma(plataforma);
	}

	plataformaSeleccionada.value = null;
	isEditing.value = false;

	await loadPlataformas();
};

const editPlataforma = (plataforma) => {
	plataformaSeleccionada.value = plataforma;
	isEditing.value = true;
};

const removePlataforma = async (id) => {
	if (!confirm('¿Seguro que deseas eliminar esta plataforma?')) return;
	await deletePlataforma(id);
	await loadPlataformas();
};
</script>

<style scoped></style>
