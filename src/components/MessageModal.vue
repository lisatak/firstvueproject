<script setup>

const emit = defineEmits(['close'])

</script>

<template>
    <button @click="emit('close')">Close</button>
    <slot/>

</template>