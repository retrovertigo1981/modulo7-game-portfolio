<template>
	<!-- 
        TAREAS PARA COMPLETAR:
        1. Implementar la carga de datos desde Firebase en el método loadData
        2. Conectar el método guardarJuego para crear/editar en Firestore
        3. Implementar eliminarJuego con confirmación
        4. Asegurar que el v-for recorra los juegos correctamente
        
        PISTA: Observa PlataformasView.vue para ver el patrón CRUD completo
    -->

	<h1 class="text-center my-5 fw-bold display-5">Biblioteca de Juegos</h1>
	<p class="text-muted text-center mb-5">
		Completa las tareas para gestionar tu colección de videojuegos
	</p>

	<!-- 
        TODO: El formulario solo debe mostrarse para admin
        (Ya está implementado con v-if, no tocar)
    -->
	<JuegoForm
		v-if="isAdmin"
		:juego="juegoSeleccionado"
		:plataformas="plataformas"
		:generos="generos"
		@guardar="guardarJuego"
	/>

	<!-- 
        TODO: Implementar el v-for para recorrer el array 'juegos'
        PISTA: Usa :key="juego.id" y pasa el objeto juego como prop
    -->
	<div class="row">
		<div class="col-md-3 mb-4">
			<!-- Ejemplo estático (eliminar cuando implementes el v-for): -->
			<div class="alert alert-info">
				Aquí aparecerán los juegos cuando implementes el v-for
			</div>

			<!-- TODO: Descomenta y completa:
            <JuegoCard 
                v-for="juego in juegos" 
                :key="juego.id"
                :juego="juego"
                @edit="editJuego"
                @delete="removeJuego"
            />
            -->
		</div>
	</div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useStore } from 'vuex';
import {
	getJuegos,
	createJuego,
	updateJuego,
	deleteJuego,
} from '@/services/juegoService';
import { getPlataformas } from '@/services/plataformaService';
import { getGeneros } from '@/services/generoService';
import JuegoCard from '@/components/JuegoCard.vue';
import JuegoForm from '@/components/JuegoForm.vue';

// Estado del componente
const juegos = ref([]);
const plataformas = ref([]);
const generos = ref([]);

const juegoSeleccionado = ref(null);
const isEditing = ref(false);

const store = useStore();
const isAdmin = computed(() => store.state.rol === 'admin');

// TODO: Implementar loadData
// Debe cargar juegos, plataformas y géneros usando los servicios
// PISTA: Usa await y Promise.all para cargar todo simultáneamente
const loadData = async () => {
	console.log('TODO: Implementar carga de datos desde Firestore');
	// Ejemplo de estructura:
	// juegos.value = await getJuegos()
	// plataformas.value = await getPlataformas()
	// generos.value = await getGeneros()
};

onMounted(() => {
	// TODO: Llamar a loadData()
	console.log('TODO: Llamar loadData() aquí');
});

// TODO: Implementar guardarJuego
// Debe detectar si es edición o creación
const guardarJuego = async (juego) => {
	console.log('TODO: Guardar juego', juego);
	console.log('isEditing:', isEditing.value);

	// PISTA: Si isEditing es true, usar updateJuego
	// Si es false, usar createJuego

	// Después de guardar:
	// 1. Limpiar juegoSeleccionado (null)
	// 2. Poner isEditing en false
	// 3. Recargar la lista (loadData)
};

const editJuego = (juego) => {
	console.log('TODO: Preparar edición de', juego);
	// PISTA: Asignar el juego a juegoSeleccionado
	// y activar modo edición
	juegoSeleccionado.value = juego;
	isEditing.value = true;
};

const removeJuego = async (id) => {
	console.log('TODO: Eliminar juego con id', id);
	// PISTA:
	// 1. Confirmar con confirm()
	// 2. await deleteJuego(id)
	// 3. Recargar lista
};
</script>

<style scoped></style>
