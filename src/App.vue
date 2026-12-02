<script setup>
  import {ref, provide} from 'vue'

  import Header from '@/components/Header.vue'
  import Tabs from '@/components/Tabs.vue'
  import Home from '@/components/Home.vue'

  const currentTab = ref(Home)
  function updateCurrentTab(tab) {
    currentTab.value = tab
  }
  const username = ref('')
  function updateUsername(newName) {
    username.value = newName
  }

  provide('currentTab', {currentTab, updateCurrentTab})
  provide('username', {username, updateUsername})
  

</script>

<template>
  <Header/>
  <Tabs/>
  <component :is="currentTab"></component>
</template>

<style scoped></style>
