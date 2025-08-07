// JWT 토큰 생성 및 검증 유틸리티

export interface TokenPayload {
  userId: string
  username: string
  exp: number
}

/**
 * UTF-8 안전 Base64 인코딩
 * @param str - 인코딩할 문자열
 * @returns Base64 인코딩된 문자열
 */
const safeBase64Encode = (str: string): string => {
  return btoa(
    encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (match, p1) => {
      return String.fromCharCode(parseInt(p1, 16))
    }),
  )
}

/**
 * UTF-8 안전 Base64 디코딩
 * @param str - 디코딩할 Base64 문자열
 * @returns 원본 문자열
 */
const safeBase64Decode = (str: string): string => {
  return decodeURIComponent(
    Array.prototype.map
      .call(atob(str), (c: string) => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
      })
      .join(''),
  )
}

/**
 * JWT 토큰 생성 (임의 토큰)
 * @param username - 사용자명 (한글 지원)
 * @returns JWT 토큰 문자열
 */
export const generateJWT = (username: string): string => {
  const payload: TokenPayload = {
    userId: Math.random().toString(36).substr(2, 9), // 임의 ID 생성
    username,
    exp: Date.now() + 8 * 60 * 60 * 1000, // 8시간 후 만료
  }

  // UTF-8 안전 인코딩으로 JWT 생성
  const header = safeBase64Encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payloadEncoded = safeBase64Encode(JSON.stringify(payload))
  const signature = safeBase64Encode('fake-signature') // 실제로는 서버에서 서명

  return `${header}.${payloadEncoded}.${signature}`
}

/**
 * JWT 토큰 검증 및 페이로드 추출
 * @param token - JWT 토큰
 * @returns 유효한 경우 페이로드, 무효한 경우 null
 */
export const validateJWT = (token: string): TokenPayload | null => {
  try {
    const [, payloadEncoded] = token.split('.')
    const payload = JSON.parse(safeBase64Decode(payloadEncoded))

    // 만료 시간 확인
    if (payload.exp < Date.now()) {
      console.log('토큰 만료됨')
      return null
    }

    return payload
  } catch (error) {
    console.error('토큰 검증 실패:', error)
    return null
  }
}

/**
 * 토큰에서 사용자명 추출
 * @param token - JWT 토큰
 * @returns 사용자명 또는 null
 */
export const extractUsername = (token: string): string | null => {
  const payload = validateJWT(token)
  return payload ? payload.username : null
}
