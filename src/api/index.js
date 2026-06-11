import request from '@/utils/request'

// 首页
export const getHomeData = () => request.get('/home')

// 分类
export const getCategories = () => request.get('/categories')

// 课程
export const getCourseList = (params) => request.get('/courses', { params })
export const getCourseDetail = (id) => request.get(`/courses/${id}`)

// 作品
export const getWorkList = (params) => request.get('/works', { params })
export const getWorkDetail = (id) => request.get(`/works/${id}`)
export const likeWork = (id, userId) => request.post(`/works/${id}/like`, { userId })

// 社区
export const getTopics = (params) => request.get('/topics', { params })
export const getTopicDetail = (id) => request.get(`/topics/${id}`)

// 名师
export const getInstructors = () => request.get('/instructors')
export const getInstructorDetail = (id) => request.get(`/instructors/${id}`)

// 直播
export const getLiveList = () => request.get('/lives')

// 用户
export const login = (data) => request.post('/auth/login', data)
export const getUserProfile = () => request.get('/user/profile')
export const updateUserProfile = (data) => request.put('/user/profile', data)
export const getLearningHistory = () => request.get('/user/learning')
export const getUserWorks = () => request.get('/user/works')
export const getUserFavorites = () => request.get('/user/favorites')
