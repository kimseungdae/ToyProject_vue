<script setup lang="ts">
import { ref } from 'vue'
import { getPost } from '@/services/postService'
import type { PostTypes } from '@/types'

const post = ref<PostTypes | null>(null)

const fetchPost = async () => {
  const response = await getPost(100)
  post.value = response.data
  console.log(post.value)
}
</script>

<template>
  <div class="about">
    <h2>소개 페이지</h2>
    <p>이것은 Vue.js 빠른 설정 템플릿입니다.</p>

    <div class="features">
      <h3>Api 호출 예제</h3>
      <ul>
        <li>
          <button @click="fetchPost">게시글 가져오기</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.about {
  padding: 20px;
}

.features {
  margin-top: 30px;

  ul {
    margin-top: 15px;
    li {
      margin: 8px 0;
    }
  }
}
</style>
