<script setup>
    import {ref, inject} from 'vue'

    import Home from '@/components/Home.vue'
    import Clubs from '@/components/Clubs.vue'
    import Notifications from '@/components/Notifications.vue'
    
    const tabs = {
        Home,
        Clubs,
        Notifications
    }

    const {currentTab, updateCurrentTab} = inject('currentTab')

</script>

<template>
    <div class="tabs">
        <button
            v-for="(_, tab) in tabs"
            :key ="tab"
            :class="['button', { active: currentTab === tabs[tab]}]"
            @click="updateCurrentTab(tabs[tab])"
        >
        {{tab}}
        </button>
    </div>
</template>

<style scoped>
    .tabs {
        display: flex;
        justify-content: center;
        margin-bottom: 20px;
    }

    .button {
        padding: 10px 20px;
        margin: 0 5px;
        border: none;
        background-color: #f0f0f0;
        cursor: pointer;
        transition: background-color 0.3s ease;
    }

    .button:hover {
        background-color: #e0e0e0;
    }

    .button.active {
        background: #e0e0e0;
    }
</style>