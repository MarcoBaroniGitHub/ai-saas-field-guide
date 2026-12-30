<script setup lang="ts">
const {data, error} = await useFetch('/api/records')
const selected = ref<string | null>(null)
</script>
<template><section><h1>Record lookup</h1><p>Synthetic records only. No account or real data is connected.</p><p v-if="error">Demo unavailable.</p><ul v-else><li v-for="r in data" :key="r.id"><UiButton @click="selected = r.id">{{r.label}} · {{r.id}}</UiButton><p v-if="selected === r.id">{{r.photos.join(', ')}}</p></li></ul></section></template>
