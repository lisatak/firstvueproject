<script setup>
    import {ref} from 'vue'
    import {clubs} from '@/mock_data/clubs.js' 
    import SearchBar from '@/components/SearchBar.vue'
    import NewClubForm from './NewClubForm.vue'
    import MessageModal from './MessageModal.vue'

    const clubsList = ref(clubs)

    const filteredClubs = ref(clubsList.value)

    const isFiltered = ref(false)

    const searchText = ref("")

    const showModal = ref(false)
    const showMessageModal = ref(false)

    const message = ref("")

    function filterClubs(text) {
        searchText.value = text
        filteredClubs.value = clubsList.value.filter(club => {
            return club.name.toLowerCase().includes(text.toLowerCase()) || 
                   club.description.toLowerCase().includes(text.toLowerCase())
        })
        isFiltered.value = true
        
    }

    function resetFilter() {
        searchText.value = ''
        filteredClubs.value = clubsList.value
        isFiltered.value = false
    }

    function createClub(newClub) {
        clubsList.value.push(newClub)
        showModal.value = false
        message.value = `Successfully created new club \"${newClub.name}\"`
        showMessageModal.value = true

    }

</script>

<template>
    <button @click="showModal = true">Create New Club</button>
      <!-- use the modal component, pass in the prop -->
      <NewClubForm 
        v-if="showModal" 
        @create="(newClub) => createClub(newClub)"
        @close="showModal=false" />
        
    <SearchBar @search="(text) => filterClubs(text)"/>
    <p v-if="isFiltered">Searching for clubs with "{{ searchText }}"</p>
    <button v-if="isFiltered" @click="resetFilter()">remove filter</button>
    <ul>
        <li v-for="club in filteredClubs" :key="club.name">
            <h3>{{ club.name }}</h3>
            <p>{{ club.description }}</p>
            <p>{{ club.clubType }}</p>
        </li>
    </ul>
    
    <MessageModal 
        v-if="showMessageModal"
        @close="showMessageModal = false"
    >
        {{ message }}
    </MessageModal>
    
</template>