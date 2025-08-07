// 쿠키 관리 유틸리티

const AUTH_COOKIE_NAME = 'auth_token'

/**
 * 인증 토큰을 세션 쿠키에 저장
 * @param token - JWT 토큰
 */
export const saveAuthCookie = (token: string): void => {
  document.cookie = `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}; path=/; SameSite=Lax`
  console.log('토큰이 쿠키에 저장됨')
}

/**
 * 쿠키에서 인증 토큰 조회
 * @returns 토큰 문자열 또는 null
 */
export const getAuthCookie = (): string | null => {
  const cookies = document.cookie.split(';')

  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=')
    if (name === AUTH_COOKIE_NAME) {
      return decodeURIComponent(value)
    }
  }

  return null
}

/**
 * 인증 쿠키 삭제
 */
export const removeAuthCookie = (): void => {
  document.cookie = `${AUTH_COOKIE_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`
  console.log('인증 쿠키가 삭제됨')
}

/**
 * 인증 쿠키 존재 여부 확인
 * @returns boolean
 */
export const hasAuthCookie = (): boolean => {
  return getAuthCookie() !== null
}
