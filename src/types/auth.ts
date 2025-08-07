// 인증 관련 타입 정의

export interface AuthState {
  isAuthenticated: boolean // 인증 상태
  user: string // 사용자명
  token: string // JWT 토큰
  login: (username: string) => void // 로그인 함수 (username 필수)
  logout: () => void // 로그아웃 함수
}
