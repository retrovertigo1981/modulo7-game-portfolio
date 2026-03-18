<template>
	<div class="d-flex flex-column min-vh-100">
		<Navbar />

		<main class="container mt-4 flex-grow-1 mb-5">
			<router-view />
		</main>

		<Footer />
	</div>
</template>

<script setup>
import Footer from './components/layout/Footer.vue';
import Navbar from './components/layout/Navbar.vue';
</script>

<style>
/* Estilos globales opcionales */
html {
	scroll-behavior: smooth;
}
</style>
