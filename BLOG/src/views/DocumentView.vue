<template>

  <div class="bg-light-success">
    <h1>문서 화면</h1>
  </div>
  
</template>

<script setup>

import { ref, onMounted } from 'vue'


// 스토어 불러오기
import { storeToRefs } from 'pinia'

import { useAppStore } from '@/stores/app'
const appStore = useAppStore();
const { title } = storeToRefs(appStore);


onMounted(() => {
  console.log(`DocumentView::onMounted 호출됨`);

  title.value = '게시물';

})

</script>

<style scoped>

.post-card {
  border: none;
  border-radius: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 1rem;
  transition: transform 0.2s;
}

.post-card:hover {
  transform: translateY(-5px);
}

.post-card img {
  border-radius: 0.5rem;
  object-fit: cover;
  height: 180px;
  width: 100%;
}

</style>
