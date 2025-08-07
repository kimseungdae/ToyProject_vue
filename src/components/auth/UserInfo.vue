<template>
  <div class="user-info-bar">
    <div class="user-details">
      <span class="welcome-message">환영합니다, {{ username }}님!</span>
      <span class="session-status">🟢 세션 활성</span>
    </div>
    <button @click="handleLogout" class="logout-button">로그아웃</button>
  </div>
</template>

<script setup lang="ts">
// Props 정의
interface Props {
  username: string // 사용자명
  onLogout: () => void // 로그아웃 처리 함수
}

const props = defineProps<Props>()

// 로그아웃 처리 함수
const handleLogout = (): void => {
  console.log('로그아웃 시도:', props.username)

  if (confirm('정말 로그아웃하시겠습니까?')) {
    props.onLogout()
  }
}
</script>

<style scoped>
.user-info-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: linear-gradient(135deg, #e8f5e8 0%, #f0f8f0 100%);
  border-radius: 8px;
  border-left: 4px solid #4caf50;
  margin-bottom: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.welcome-message {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
}

.session-status {
  font-size: 12px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 4px;
}

.logout-button {
  padding: 8px 16px;
  background-color: #f44336;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.logout-button:hover {
  background-color: #d32f2f;
}

.logout-button:active {
  transform: translateY(1px);
}

/* 모바일 대응 */
@media (max-width: 480px) {
  .user-info-bar {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .user-details {
    align-items: center;
  }
}
</style>
