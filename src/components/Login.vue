<script setup>

import {ref, inject} from 'vue'

const newUsername = ref("")
const {updateUsername} = inject("username")

</script>

<template>
    <form>
        <input v-model="newUsername" placeholder="Username"/>

        <input id="password" placeholder="Password"/>
    </form>
    <button @click="updateUsername(newUsername)">Log in</button>
</template>

<style scoped>
form {
    text-align: center;
    border-radius: 5px;
    background-color: #f2f2f2;
    padding: 20px;
}


input {
    width: 100%;
    padding: 12px;
    margin: 8px 0;
    display: inline-block;
    border: 1px solid #ccc;
    border-radius: 4px;
    box-sizing: border-box;
}

</style>