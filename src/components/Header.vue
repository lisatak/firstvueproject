<script setup>
    import {ref, inject} from 'vue'
    import Login from '@/components/Login.vue'

    const {username} = inject('username')
    const {updateCurrentTab} = inject('currentTab')

</script>

<template>
    <h1>Book Club App</h1>
    <p v-if="username != ''">{{username}}</p>
    <button v-else @click="updateCurrentTab(Login)">Log in</button>
</template>

<style scoped>
</style>