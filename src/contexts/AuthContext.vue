<template>
  <!-- 비인증 상태 -->
  <LoginForm v-if="!authState.isAuthenticated" :onLogin="handleLogin" />

  <!-- 인증된 상태 -->
  <div v-else>
    <UserInfo :username="authState.user" :onLogout="handleLogout" />
    <slot />
  </div>
</template>

<script setup lang="ts">
import { provide, reactive, onMounted } from 'vue'
import LoginForm from '@/components/auth/LoginForm.vue'
import UserInfo from '@/components/auth/UserInfo.vue'
import { generateJWT, validateJWT } from '@/utils/token'
import { saveAuthCookie, getAuthCookie, removeAuthCookie } from '@/utils/cookie'
import type { AuthState } from '@/types'

// 인증 상태 관리
const authState = reactive<AuthState>({
  isAuthenticated: false,
  user: '',
  token: '',
  login: () => {}, // 아래에서 정의
  logout: () => {}, // 아래에서 정의
})

/**
 * 로그인 처리 함수
 * @param username - 사용자명
 */
const handleLogin = (username: string): void => {
  console.log('로그인 처리 시작:', username)

  // JWT 토큰 생성
  const token = generateJWT(username)

  // 상태 업데이트
  authState.isAuthenticated = true
  authState.user = username
  authState.token = token

  // 쿠키에 저장
  saveAuthCookie(token)
  console.log('로그인 완료')
}

/**
 * 로그아웃 처리 함수
 */
const handleLogout = (): void => {
  console.log('로그아웃 처리 시작')

  // 상태 초기화
  authState.isAuthenticated = false
  authState.user = ''
  authState.token = ''

  // 쿠키에서 제거
  removeAuthCookie()
  console.log('로그아웃 완료')
}

// 상태 객체에 함수 연결
authState.login = handleLogin
authState.logout = handleLogout

/**
 * 앱 초기화 시 자동 로그인 체크
 */
onMounted(() => {
  console.log('인증 상태 초기화 중...')
  const token = getAuthCookie()

  if (!token) {
    console.log('저장된 토큰 없음')
    return
  }

  const payload = validateJWT(token)
  if (payload) {
    // 유효한 토큰으로 자동 로그인
    authState.isAuthenticated = true
    authState.user = payload.username
    authState.token = token
    console.log('자동 로그인 성공:', payload.username)
  } else {
    // 만료된 토큰 제거
    removeAuthCookie()
    console.log('만료된 토큰 제거됨')
  }
})

// 자식 컴포넌트들에게 인증 상태 제공
provide('auth', authState)
</script>
