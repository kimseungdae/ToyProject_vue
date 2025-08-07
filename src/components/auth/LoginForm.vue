<template>
  <div class="login-container">
    <h1>로그인 필요</h1>
    <div class="login-form">
      <input
        type="text"
        v-model="username"
        placeholder="사용자명을 입력하세요"
        @keyup.enter="handleLogin"
        class="username-input"
      />
      <button @click="handleLogin" :disabled="!username.trim()" class="login-button">로그인</button>
    </div>
    <p class="session-info">💡 브라우저 탭을 닫으면 자동으로 로그아웃됩니다</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Props 정의
interface Props {
  onLogin: (username: string) => void // 로그인 처리 함수
}

const props = defineProps<Props>()

// 상태 관리
const username = ref('')

// 로그인 처리 함수
const handleLogin = (): void => {
  const trimmedUsername = username.value.trim()

  if (!trimmedUsername) {
    alert('사용자명을 입력해주세요')
    return
  }

  console.log('로그인 시도:', trimmedUsername)
  props.onLogin(trimmedUsername)
  username.value = '' // 입력 필드 초기화
}
</script>

<style scoped>
.login-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
}

.login-container h1 {
  margin-bottom: 30px;
  color: #333;
  text-align: center;
}

.login-form {
  display: flex;
  gap: 12px;
  width: 100%;
  max-width: 400px;
}

.username-input {
  flex: 1;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.2s;
}

.username-input:focus {
  outline: none;
  border-color: #4caf50;
}

.login-button {
  padding: 12px 24px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.login-button:hover:not(:disabled) {
  background-color: #45a049;
}

.login-button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.session-info {
  margin-top: 20px;
  font-size: 14px;
  color: #666;
  text-align: center;
}
</style>
