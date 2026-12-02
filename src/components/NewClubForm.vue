<script setup>
import {ref} from 'vue'
import {Club} from '@/mock_data/clubs.js'

const clubName = ref('')
const description = ref('')

const emit = defineEmits(["create", "close"])
const clubTypes = ref([
    "private",
    "public"
])
const clubType = ref("")


</script>

<template>
    <div >
        <div class="modal-content">
            <button class="close" @click="emit('close')">X</button>
            <form v-on:submit="emit('create', new Club(clubName, description, clubType))">
                    <label>Club Name</label>
                    <input type=text v-model="clubName">

                    <label>Description</label>
                    <input type=text v-model="description"/>

                    <label>Club Type</label>
                    <div v-for="type in clubTypes">
                        <input 
                            type="radio" 
                            :id="type" 
                            :value="type"
                            v-model="clubType"
                        />
                        <label for="type">{{type}}</label>
                    </div>


                    <button type="submit">Submit</button>
                </form>
        </div>
    </div>
</template>

<style scoped>
form {
    text-align: center;
    border-radius: 5px;
    background-color: #f2f2f2;
    padding: 20px;
}

input{
    margin: 8px 0;
    padding: 12px;
}

input[type=text] {
    width: 100%;
    display: inline-block;
    border: 1px solid #ccc;
    border-radius: 4px;
    box-sizing: border-box;
}

input[type=radio] {
    margin: 8px 0;
    padding: 12px;
}
</style>