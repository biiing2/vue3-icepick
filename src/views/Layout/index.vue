<script setup>
import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue'

import { useCategoryStore } from '@/stores/categoryStore'
import { onMounted } from 'vue'
const categoryStore = useCategoryStore()

onMounted(() => {
  categoryStore.getCategory()
})

</script>

<template>
  <div class="main-layout">
    <LayoutFixed />
    <LayoutNav />
    <LayoutHeader /> 
    <main class="router-view-container">
      <RouterView :key="$route.fullPath" />
    </main>
    <LayoutFooter />
  </div>
</template>

<style scoped lang="scss">
.main-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.router-view-container {
  flex: 1;
  background: #fff; /* 内容区白色背景 */
}
</style>