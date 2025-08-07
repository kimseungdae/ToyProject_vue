import axios from 'axios'
import { API_BASE_URL, API_TIMEOUT } from '@/constants'

// API 기본 설정
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
})

// 요청 인터셉터 (토큰 등 추가)
api.interceptors.request.use((config) => {
  // 여기에 토큰 추가 로직
  return config
})

// 응답 인터셉터 (에러 처리)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API 에러:', error)
    return Promise.reject(error)
  },
)

export default api
