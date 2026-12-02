<script setup>
    import {ref} from 'vue'

    const searchText = ref('')

    const emit = defineEmits(['search'])
</script>

<template>
    <input 
        v-model="searchText" 
        placeholder="Search..."
        @keyup.enter="emit('search', searchText)"/>
</template>