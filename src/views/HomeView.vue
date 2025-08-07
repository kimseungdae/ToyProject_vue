<template>
  <div class="home">
    <h2>홈페이지</h2>

    <!-- Pinia Store 테스트 -->
    <div class="counter-section">
      <p>카운터: {{ counter.count }}</p>
      <button @click="counter.increment()" class="btn">+1</button>
      <button @click="counter.decrement()" class="btn">-1</button>
    </div>

    <!-- API 호출 테스트 -->
    <div class="api-section">
      <button @click="fetchPost" class="btn">게시글 가져오기</button>
      <div v-if="posts" class="post">
        <ul>
          <li v-for="post in posts" :key="post.id">
            <h3>{{ post.title }}</h3>
            <p>{{ post.body }}</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCounterStore } from '@/stores/counter'
import { getPosts } from '@/services/postService'
import type { PostTypes } from '@/types'

// Pinia store 사용
const counter = useCounterStore()

// 휘발성 데이터
const posts = ref<PostTypes[]>([])

// 게시글 가져오기
const fetchPost = async () => {
  try {
    console.log('fetchPost')
    const response = await getPosts()
    posts.value = response.data

    console.log(response)
  } catch (error) {
    console.error('게시글 가져오기 실패:', error)
  }
}
</script>

<style lang="scss" scoped>
.home {
  padding: 20px;
}

.counter-section,
.api-section {
  margin: 30px 0;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.post {
  margin-top: 20px;
  padding: 15px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

button {
  margin-right: 10px;
}
</style>
