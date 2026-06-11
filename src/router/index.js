import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/home/Index.vue'),
        meta: { title: '首页' }
      },
      {
        path: 'course',
        name: 'CourseList',
        component: () => import('@/views/course/List.vue'),
        meta: { title: '课程中心' }
      },
      {
        path: 'course/:id',
        name: 'CourseDetail',
        component: () => import('@/views/course/Detail.vue'),
        meta: { title: '课程详情' }
      },
      {
        path: 'gallery',
        name: 'GalleryList',
        component: () => import('@/views/gallery/List.vue'),
        meta: { title: '作品展示' }
      },
      {
        path: 'gallery/:id',
        name: 'GalleryDetail',
        component: () => import('@/views/gallery/Detail.vue'),
        meta: { title: '作品详情' }
      },
      {
        path: 'gallery/upload',
        name: 'GalleryUpload',
        component: () => import('@/views/gallery/Upload.vue'),
        meta: { title: '上传作品' }
      },
      {
        path: 'community',
        name: 'CommunityList',
        component: () => import('@/views/community/List.vue'),
        meta: { title: '社区' }
      },
      {
        path: 'community/:id',
        name: 'CommunityDetail',
        component: () => import('@/views/community/Detail.vue'),
        meta: { title: '话题详情' }
      },
      {
        path: 'instructor',
        name: 'InstructorList',
        component: () => import('@/views/instructor/List.vue'),
        meta: { title: '名师风采' }
      },
      {
        path: 'instructor/:id',
        name: 'InstructorDetail',
        component: () => import('@/views/instructor/Detail.vue'),
        meta: { title: '名师详情' }
      },
      {
        path: 'live',
        name: 'LiveList',
        component: () => import('@/views/instructor/Live.vue'),
        meta: { title: '直播课堂' }
      },
      {
        path: 'user',
        name: 'UserCenter',
        component: () => import('@/views/user/Index.vue'),
        meta: { title: '个人中心' },
        children: [
          {
            path: '',
            name: 'UserProfile',
            component: () => import('@/views/user/Profile.vue'),
            meta: { title: '个人资料' }
          },
          {
            path: 'learning',
            name: 'UserLearning',
            component: () => import('@/views/user/Learning.vue'),
            meta: { title: '学习记录' }
          },
          {
            path: 'works',
            name: 'UserWorks',
            component: () => import('@/views/user/Works.vue'),
            meta: { title: '我的作品' }
          },
          {
            path: 'favorites',
            name: 'UserFavorites',
            component: () => import('@/views/user/Favorites.vue'),
            meta: { title: '我的收藏' }
          }
        ]
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  document.title = `${to.meta.title || '首页'} - 剪纸在线学习平台`
})

export default router
