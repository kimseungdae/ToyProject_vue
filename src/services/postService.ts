import api from './api'
import type { PostTypes } from '@/types'

// 게시글 목록 조회
export const getPosts = () => {
  console.log('getPosts 11111111111111111111')
  return api.get<PostTypes[]>('/posts')
}

// 게시글 단일 조회
export const getPost = (id: number) => {
  console.log('getPost 222222222222222222222')
  return api.get<PostTypes>(`/posts/${id}`)
}
